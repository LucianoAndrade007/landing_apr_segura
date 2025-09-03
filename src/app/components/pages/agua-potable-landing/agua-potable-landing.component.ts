import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-agua-potable-landing',
  templateUrl: './agua-potable-landing.component.html',
  styleUrls: ['./agua-potable-landing.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class AguaPotableLandingComponent implements OnInit {

  contactForm!: FormGroup;
  isSubmitting = false;
  expandedGalleryItems: Set<number> = new Set();

  features = [
    {
      icon: 'fas fa-users',
      title: 'Gestión de Socios APR',
      description: 'Administre socios, dirigentes y operadores de su APR de manera centralizada y segura.'
    },
    {
      icon: 'fas fa-clipboard-list',
      title: 'Lecturas Automatizadas',
      description: 'Capture lecturas de medidores rurales con validaciones especiales para APR.'
    },
    {
      icon: 'fas fa-calculator',
      title: 'Tarifas APR Personalizadas',
      description: 'Configure tarifas acordes a la realidad rural y normativas APR vigentes.'
    },
    {
      icon: 'fas fa-credit-card',
      title: 'Cobranza Rural Segura',
      description: 'Procese pagos rurales, boletas electrónicas y control de morosidad especializado.'
    },
    {
      icon: 'fas fa-chart-bar',
      title: 'Reportes para APR',
      description: 'Informes específicos para APR: SISS, municipalidad y control de subsidios.'
    },
    {
      icon: 'fas fa-shield-alt',
      title: 'Seguridad Total',
      description: 'Protección de datos certificada y backup automático para tranquilidad de su APR.'
    }
  ];

  statistics = [
    {
      icon: 'fas fa-home',
      value: '500+',
      label: 'Hogares conectados'
    },
    {
      icon: 'fas fa-tint',
      value: '45,000+',
      label: 'Lecturas APR Procesadas'
    },
    {
      icon: 'fas fa-shield-alt',
      value: '99.9%',
      label: 'Seguridad Garantizada'
    },
    {
      icon: 'fas fa-clock',
      value: '24/7',
      label: 'Soporte APR'
    }
  ];

  modules = [
    {
      icon: 'fas fa-user-cog',
      title: 'Gestión de Socios APR',
      features: [
        'Registro de socios rurales',
        'Gestión de dirigentes APR',
        'Control de accesos por roles',
        'Historial de actividades'
      ]
    },
    {
      icon: 'fas fa-eye',
      title: 'Monitoreo y Lecturas',
      features: [
        'Registro de lecturas manuales',
        'Validación automática de consumos',
        'Detección de anomalías',
        'Programación de rutas de lectura'
      ]
    },
    {
      icon: 'fas fa-money-bill-wave',
      title: 'Facturación y Pagos',
      features: [
        'Cálculo automático de facturas',
        'Múltiples métodos de pago',
        'Generación de comprobantes',
        'Control de morosidad'
      ]
    },
    {
      icon: 'fas fa-cogs',
      title: 'Configuración y Tarifas',
      features: [
        'Tarifas por categoría de usuario',
        'Configuración de subsidios',
        'Gestión de descuentos',
        'Parámetros del sistema'
      ]
    },
    {
      icon: 'fas fa-file-alt',
      title: 'Reportería',
      features: [
        'Reportes de consumo',
        'Estados de cuenta',
        'Análisis de recaudación',
        'Exportación de datos'
      ]
    },
    {
      icon: 'fas fa-shield-alt',
      title: 'Seguridad',
      features: [
        'Autenticación segura',
        'Backup automático',
        'Auditoría de cambios',
        'Recuperación de datos'
      ]
    }
  ];

  benefits = [
    {
      icon: 'fas fa-rocket',
      title: 'Eficiencia Rural',
      description: 'Automatice la gestión de su APR y reduzca la carga administrativa de los dirigentes.'
    },
    {
      icon: 'fas fa-shield-alt',
      title: 'Seguridad APR',
      description: 'Protección total de datos con respaldo automático y cumplimiento normativo.'
    },
    {
      icon: 'fas fa-mobile-alt',
      title: 'Acceso Rural',
      description: 'Funciona perfectamente en zonas rurales con conexión limitada.'
    },
    {
      icon: 'fas fa-headset',
      title: 'Soporte Especializado APR',
      description: 'Equipo de soporte con experiencia específica en Agua Potable Rural.'
    }
  ];

  constructor(
    private router: Router,
    private formBuilder: FormBuilder
  ) {}

  ngOnInit(): void {
    this.initContactForm();
  }

  initContactForm(): void {
    this.contactForm = this.formBuilder.group({
      firstName: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      phone: [''],
      company: [''],
      region: ['', Validators.required],
      message: [''],
      terms: [false, Validators.requiredTrue]
    });
  }

  navigateTo(route: string): void {
    this.router.navigate([route]);
  }

  scrollToFeatures(): void {
    const element = document.getElementById('caracteristicas-apr');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }

  toggleGalleryDetails(index: number): void {
    if (this.expandedGalleryItems.has(index)) {
      this.expandedGalleryItems.delete(index);
    } else {
      this.expandedGalleryItems.add(index);
    }
  }

  isGalleryExpanded(index: number): boolean {
    return this.expandedGalleryItems.has(index);
  }

  openContactModal(): void {
    // Reset form when opening modal
    this.contactForm.reset();
    this.contactForm.patchValue({
      firstName: '',
      email: '',
      phone: '',
      company: '',
      region: '',
      message: '',
      terms: false
    });
    
    // Open Bootstrap modal
    const modalElement = document.getElementById('contactModal');
    if (modalElement) {
      const bootstrap = (window as any).bootstrap;
      if (bootstrap && bootstrap.Modal) {
        const modal = new bootstrap.Modal(modalElement);
        modal.show();
      }
    }
  }

  onSubmitContact(): void {
    if (this.contactForm.valid && !this.isSubmitting) {
      this.isSubmitting = true;
      
      const formData = this.contactForm.value;
      
      // Create email content
      const emailSubject = `Consulta Comercial APR Segura - ${formData.firstName}`;
      const emailBody = this.createEmailBody(formData);
      
      // Create mailto link
      const mailtoLink = `mailto:contacto@aprsegura.cl?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
      
      // Open email client
      window.location.href = mailtoLink;
      
      // Show success message and close modal
      setTimeout(() => {
        this.isSubmitting = false;
        this.showSuccessMessage();
        this.closeModal();
      }, 1000);
    } else {
      // Mark all fields as touched to show validation errors
      Object.keys(this.contactForm.controls).forEach(key => {
        this.contactForm.get(key)?.markAsTouched();
      });
    }
  }

  private createEmailBody(formData: any): string {
    const regionNames: { [key: string]: string } = {
      'arica-parinacota': 'Arica y Parinacota',
      'tarapaca': 'Tarapacá',
      'antofagasta': 'Antofagasta',
      'atacama': 'Atacama',
      'coquimbo': 'Coquimbo',
      'valparaiso': 'Valparaíso',
      'metropolitana': 'Metropolitana',
      'ohiggins': "O'Higgins",
      'maule': 'Maule',
      'nuble': 'Ñuble',
      'biobio': 'Biobío',
      'araucania': 'La Araucanía',
      'los-rios': 'Los Ríos',
      'los-lagos': 'Los Lagos',
      'aysen': 'Aysén',
      'magallanes': 'Magallanes'
    };

    return `CONSULTA COMERCIAL - APR SEGURA
    
═══════════════════════════════════════
DATOS DE CONTACTO
═══════════════════════════════════════

Nombre: ${formData.firstName}
Correo: ${formData.email}
Teléfono: ${formData.phone || 'No proporcionado'}
APR/Empresa: ${formData.company || 'No especificado'}
Región: ${regionNames[formData.region] || formData.region}

═══════════════════════════════════════
MENSAJE
═══════════════════════════════════════

${formData.message || 'Sin mensaje adicional'}

═══════════════════════════════════════
INFORMACIÓN ADICIONAL
═══════════════════════════════════════

- Consulta generada desde: Landing APR Segura
- Fecha: ${new Date().toLocaleString('es-CL')}
- Acepta información comercial: Sí

---
Este correo fue generado automáticamente desde el formulario de contacto de APR Segura.`;
  }

  private showSuccessMessage(): void {
    alert('¡Gracias por su interés en APR Segura!\n\nSu consulta ha sido preparada en su cliente de correo.\nNuestro equipo se pondrá en contacto con usted a la brevedad.\n\n📧 contacto@aprsegura.cl\n📱 +56 9 6220 6316');
  }

  private closeModal(): void {
    const modalElement = document.getElementById('contactModal');
    if (modalElement) {
      const bootstrap = (window as any).bootstrap;
      if (bootstrap && bootstrap.Modal) {
        const modalInstance = bootstrap.Modal.getInstance(modalElement);
        if (modalInstance) {
          modalInstance.hide();
        }
      }
    }
  }
}
