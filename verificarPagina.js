function cacheData(key, data) {
    // ... (Función de almacenamiento en caché)
  }
  
  function retrieveData(key) {
    // ... (Función de recuperación de datos)
  }
  
  const internalPage = '/codigovalido/';
  
  function cacheInternalPage() {
    // ... (Función de almacenamiento en caché de la página interna)
  }
  
  function redirectToInternalPage() {
    // ... (Función de redirección a la página interna)
  }
  
  cacheInternalPage();
  
  window.addEventListener('load', redirectToInternalPage);
  