import { Component, OnInit, signal, AfterViewInit, ViewChild, ElementRef, PLATFORM_ID, inject, effect } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Chart, registerables } from 'chart.js';
import { DashboardService } from '../../../core/services/dashboard';
import { AuthService } from '../../../core/services/auth';

Chart.register(...registerables);

@Component({
  selector: 'app-home',
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit, AfterViewInit {
  @ViewChild('monthlyChart', { static: false }) monthlyChartRef!: ElementRef<HTMLCanvasElement>;
  
  private platformId = inject(PLATFORM_ID);
  private isBrowser = isPlatformBrowser(this.platformId);
  private dashboardService = inject(DashboardService);
  private authService = inject(AuthService);
  
  currentUser = this.authService.currentUser;
  isLoading = signal(true);
  // Filtros de fecha para el dashboard (YYYY-MM-DD)
  dateFrom = signal('');
  dateTo = signal('');
  
  // Estadísticas
  stats = signal({
    monthly_income: 25231.89,
    monthly_income_change: 15,
    new_patients_month: 4,
    new_patients_change: 5.2,
    average_ticket: 350.50,
    average_ticket_change: 2.1,
    return_rate: 65,
    today_appointments: 3,
    low_stock_products: 1,
    upcoming_appointments: [
      { id: 1, patient_name: 'Eleanor Vance', time: '09:00 AM', service: 'Consulta de Botox' },
      { id: 2, patient_name: 'Marcus Thorne', time: '10:30 AM', service: 'HydraFacial' },
      { id: 3, patient_name: 'Isabella Rossi', time: '01:00 PM', service: 'Depilación Láser' }
    ],
    monthly_performance: [
      { month: 'Enero', amount: 180 },
      { month: 'Febrero', amount: 300 },
      { month: 'Marzo', amount: 250 },
      { month: 'Abril', amount: 280 },
      { month: 'Mayo', amount: 220 },
      { month: 'Junio', amount: 260 }
    ]
    ,
    // Extended KPIs (defaults)
    utilization_rate: 72, // % of appointment slots filled
    no_show_rate: 5, // %
    cancellation_rate: 3, // %
    employee_productivity: 4200, // income per practitioner
    retail_sales: 4520.50,
    inventory_turnover: 2.4,
    avg_treatments_per_patient: 1.3,
    nps: 42
  });

  private chart: Chart | null = null;

  constructor() {
    // Limpiar el gráfico si los datos cambian
    effect(() => {
      const statsData = this.stats();
      // Solo observar cambios, la creación se hace en loadStats
      if (this.chart && statsData) {
        // El gráfico se recreará si es necesario
      }
    });
  }

  ngOnInit(): void {
    // No cargar aquí, esperar a que ViewChild esté listo
  }

  ngAfterViewInit(): void {
    // Ahora que el ViewChild está listo, cargar los datos
    this.loadStats();
  }

  onDateChange(): void {
    // Re-cargar estadísticas con los parámetros de fecha
    this.isLoading.set(true);
    this.loadStats();
  }

  loadStats(): void {
    const params: any = {};
    if (this.dateFrom()) params.date_from = this.dateFrom();
    if (this.dateTo()) params.date_to = this.dateTo();

    this.dashboardService.getStats(Object.keys(params).length ? params : undefined).subscribe({
      next: (response) => {
        console.log('Datos del dashboard recibidos:', response.data);
        this.stats.set(response.data as any);
        this.isLoading.set(false);
        
        // Esperar a que Angular actualice el DOM después de cambiar isLoading
        if (this.isBrowser) {
          setTimeout(() => {
            console.log('Verificando condiciones para crear gráfico:', {
              isBrowser: this.isBrowser,
              hasMonthlyChartRef: !!this.monthlyChartRef,
              monthlyChartRef: this.monthlyChartRef,
              monthlyPerformanceLength: response.data.monthly_performance.length
            });
            
            if (this.monthlyChartRef) {
              console.log('✅ Todas las condiciones cumplidas, creando gráfico...');
              this.createChart();
            } else {
              console.error('❌ monthlyChartRef aún no está disponible después del timeout');
            }
          }, 500);
        } else {
          console.error('❌ No es un navegador (SSR)');
        }
      },
      error: (error) => {
        console.error('Error al cargar estadísticas:', error);
        this.isLoading.set(false);
      }
    });
  }

  createChart(): void {
    if (!this.monthlyChartRef || this.chart) {
      console.log('Chart creation blocked:', { 
        hasRef: !!this.monthlyChartRef, 
        chartExists: !!this.chart 
      });
      return;
    }

    const canvas = this.monthlyChartRef.nativeElement;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      console.error('No se pudo obtener el contexto 2D del canvas');
      return;
    }

    const data = this.stats().monthly_performance;
    if (!data || data.length === 0) {
      console.error('No hay datos de monthly_performance para crear el gráfico');
      return;
    }

    console.log('Creando gráfico con datos:', data);

    this.chart = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: data.map(d => d.month),
        datasets: [{
          label: 'Citas',
          data: data.map(d => d.amount),
          backgroundColor: '#ECC94B',
          borderRadius: 8,
          barThickness: 40
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false
          },
          tooltip: {
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            titleColor: '#fff',
            bodyColor: '#fff',
            borderColor: '#ECC94B',
            borderWidth: 1,
            displayColors: false,
            callbacks: {
              label: function(context) {
                return context.parsed.y + ' citas';
              }
            }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            grid: {
              color: 'rgba(0, 0, 0, 0.05)'
            },
            ticks: {
              color: '#718096',
              font: {
                size: 12
              }
            }
          },
          x: {
            grid: {
              display: false
            },
            ticks: {
              color: '#718096',
              font: {
                size: 12
              }
            }
          }
        }
      }
    });
  }

  getChangeClass(change: number): string {
    return change >= 0 ? 'positive' : 'negative';
  }

  formatCurrency(value: number): string {
    return new Intl.NumberFormat('es-GT', {
      style: 'currency',
      currency: 'GTQ'
    }).format(value);
  }
}
