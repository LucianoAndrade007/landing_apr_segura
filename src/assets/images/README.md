# Estructura de Imágenes - SAAP Landing

## 📁 Organización de Directorios

```
src/assets/images/
├── hero/              # Imágenes principales del hero
├── features/          # Imágenes de características del producto
├── gallery/           # Galería de capturas del sistema
├── logos/             # Logos de empresa y partners  
├── icons/             # Iconos personalizados
├── backgrounds/       # Fondos y patrones
├── team/              # Fotos del equipo
├── testimonials/      # Imágenes de testimonios
├── optimized/         # Imágenes optimizadas
│   ├── webp/         # Formato WebP (preferido)
│   ├── jpg/          # Formato JPG (fallback)
│   └── png/          # Formato PNG (con transparencia)
└── original/          # Imágenes fuente originales
```

## 🎯 Buenas Prácticas

### Formatos Recomendados:
- **WebP**: Formato preferido (mejor compresión)
- **JPG**: Para fotos sin transparencia 
- **PNG**: Para imágenes con transparencia
- **SVG**: Para logos e iconos

### Tamaños Recomendados:
- **Hero**: 1920x1080, 1600x900, 1200x675
- **Features**: 600x400, 800x600
- **Team**: 400x400, 300x300 (cuadradas)
- **Logos**: Múltiples tamaños en SVG

### Convenciones de Nomenclatura:
```
hero-main.webp
feature-dashboard.jpg
logo-saap-dark.svg
icon-water-drop.svg
bg-gradient-blue.webp
team-member-01.jpg
```

### Optimización:
1. Guarda originales en `original/`
2. Optimiza y guarda en `optimized/`
3. Usa herramientas como imagemin
4. Implementa lazy loading
5. Considera responsive images con srcset

### Uso en Angular:
```typescript
// En component
heroImage = 'assets/images/hero/hero-main.webp';

// En template
<img src="assets/images/features/dashboard.webp" 
     alt="Dashboard del sistema"
     loading="lazy">
```

### Performance:
- Comprime imágenes antes de subir
- Usa WebP cuando sea posible
- Implementa lazy loading
- Considera usar CDN para producción