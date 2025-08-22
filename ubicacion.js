<script>
// Función para verificar y solicitar permisos de geolocalización
function checkGeolocationPermission() {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        function(position) {
          // Éxito: el usuario ya ha dado permiso
          console.log("Ubicación obtenida:", position.coords.latitude, position.coords.longitude);
          hideLocationModal(); // Ocultar modal si el permiso ya fue concedido
        },
        function(error) {
          if (error.code === error.PERMISSION_DENIED) {
            console.log("El usuario denegó el permiso de geolocalización");
            showLocationModal(); // Mostrar modal si el permiso fue denegado
          } else {
            console.error("Error al obtener la ubicación:", error.message);
            showLocationModal(); // Mostrar modal en caso de otro error
          }
        },
        { timeout: 5000 }
      );
    } else {
      console.log("La geolocalización no está disponible en este navegador");
      showLocationModal(); // Mostrar modal si la geolocalización no está disponible
    }
}

// Función para mostrar el modal de permisos de ubicación
function showLocationModal() {
    // Crear el modal si no existe
    if (!document.querySelector('.location-permission-card')) {
        const modalHTML = `
            <div class="location-permission-card">
                <div class="location-card-backdrop"></div>
                <div class="location-content">
                    <div class="location-icon-container">
                        <div class="location-icon-pulse"></div>
                        <div class="location-icon">
                            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" fill="#ff3008"/>
                            </svg>
                        </div>
                    </div>
                    <p class="location-heading">Location permissions
</p>
                    <p class="location-para">
                        Masive requires location permissions to verify availability in your area.</p>
                    <div class="button-wrapper">
                        <button class="accept location-button" onclick="requestPermission()">
                            <span class="button-text">Accept</span>
                            <span class="button-icon">
                                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M9 16.2L4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4L9 16.2z" fill="currentColor"/>
                                </svg>
                            </span>
                        </button>
                        <button class="reject location-button" onclick="rejectPermission()">
                            <span class="button-text">Decline</span>
                        </button>
                    </div>
                </div>
                <button class="exit-button" onclick="hideLocationModal()">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>
        `;

        // Añadir estilos al documento
        const styleElement = document.createElement('style');
        styleElement.textContent = `
            /* Estilos para el modal de permisos de ubicación ultra moderno */
            @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

            .location-permission-card {
                width: 320px;
                height: fit-content;
                background: linear-gradient(145deg, rgba(23, 23, 34, 0.95) 0%, rgba(18, 18, 30, 0.98) 100%);
                backdrop-filter: blur(10px);
                border-radius: 20px;
                border: 1px solid rgba(255, 255, 255, 0.08);
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                padding: 30px 25px;
                gap: 20px;
                position: fixed;
                bottom: 30px;
                right: 30px;
                font-family: 'Inter', sans-serif;
                box-shadow: 0 10px 40px rgba(0, 0, 0, 0.5),
                            0 0 50px rgba(255, 48, 8, 0.15),
                            inset 0 0 0 1px rgba(255, 255, 255, 0.05);
                color: #fff;
                z-index: 9999;
                overflow: hidden;
                opacity: 0;
                transform: translateY(30px) scale(0.95);
                animation: modalEnter 0.6s cubic-bezier(0.21, 1.03, 0.32, 1) forwards;
            }

            .location-card-backdrop {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: radial-gradient(circle at top right, rgba(255, 48, 8, 0.1) 0%, rgba(16, 16, 28, 0) 60%);
                z-index: -1;
            }

            .location-content {
                width: 100%;
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 15px;
                position: relative;
                z-index: 2;
            }

            .location-icon-container {
                position: relative;
                width: 60px;
                height: 60px;
                margin-bottom: 5px;
            }

            .location-icon {
                width: 100%;
                height: 100%;
                display: flex;
                justify-content: center;
                align-items: center;
                background: rgba(255, 48, 8, 0.1);
                border-radius: 50%;
                animation: iconFloat 3s ease-in-out infinite;
                position: relative;
                z-index: 2;
                box-shadow: 0 0 20px rgba(255, 48, 8, 0.3);
            }

            .location-icon svg {
                width: 30px;
                height: 30px;
            }

            .location-icon-pulse {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                border-radius: 50%;
                background: rgba(255, 48, 8, 0.2);
                z-index: 1;
                animation: pulse 2s infinite;
            }

            .location-heading {
                color: #ffffff;
                font-weight: 700;
                font-size: 20px;
                margin: 0;
                background: linear-gradient(90deg, #fff, #ffd5cc);
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
                text-align: center;
            }

            .location-para {
                font-size: 14px;
                font-weight: 400;
                color: rgba(255, 255, 255, 0.7);
                margin: 0;
                line-height: 1.6;
                text-align: center;
            }

            .button-wrapper {
                width: 100%;
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 15px;
                margin-top: 5px;
            }

            .location-button {
                flex: 1;
                padding: 12px 0;
                border: none;
                border-radius: 12px;
                cursor: pointer;
                font-weight: 600;
                font-size: 14px;
                transition: all 0.3s cubic-bezier(0.2, 0.85, 0.32, 1.2);
                display: flex;
                align-items: center;
                justify-content: center;
                position: relative;
                overflow: hidden;
            }

            .button-text {
                position: relative;
                z-index: 2;
                transition: transform 0.3s ease;
            }

            .button-icon {
                width: 20px;
                height: 20px;
                display: flex;
                align-items: center;
                justify-content: center;
                position: absolute;
                right: 15px;
                opacity: 0;
                transform: translateX(10px);
                transition: all 0.3s ease;
            }

            .accept {
                background: linear-gradient(90deg, #ff3008 0%, #ff5a3d 100%);
                color: white;
                box-shadow: 0 4px 20px rgba(255, 48, 8, 0.3);
            }

            .reject {
                background: rgba(255, 255, 255, 0.08);
                color: rgba(255, 255, 255, 0.8);
                border: 1px solid rgba(255, 255, 255, 0.1);
            }

            .accept:hover {
                box-shadow: 0 6px 25px rgba(255, 48, 8, 0.5);
                transform: translateY(-2px);
            }

            .accept:hover .button-text {
                transform: translateX(-10px);
            }

            .accept:hover .button-icon {
                opacity: 1;
                transform: translateX(0);
            }

            .reject:hover {
                background: rgba(255, 255, 255, 0.12);
                transform: translateY(-2px);
            }

            .exit-button {
                position: absolute;
                top: 15px;
                right: 15px;
                width: 24px;
                height: 24px;
                display: flex;
                align-items: center;
                justify-content: center;
                background: rgba(255, 255, 255, 0.05);
                border: none;
                border-radius: 50%;
                cursor: pointer;
                color: rgba(255, 255, 255, 0.6);
                transition: all 0.3s ease;
            }

            .exit-button svg {
                width: 14px;
                height: 14px;
            }

            .exit-button:hover {
                background: rgba(255, 255, 255, 0.1);
                color: rgba(255, 255, 255, 0.9);
                transform: rotate(90deg);
            }

            /* Animaciones */
            @keyframes modalEnter {
                0% {
                    opacity: 0;
                    transform: translateY(30px) scale(0.95);
                }
                100% {
                    opacity: 1;
                    transform: translateY(0) scale(1);
                }
            }

            @keyframes modalExit {
                0% {
                    opacity: 1;
                    transform: translateY(0) scale(1);
                }
                100% {
                    opacity: 0;
                    transform: translateY(30px) scale(0.95);
                    filter: blur(5px);
                }
            }

            @keyframes pulse {
                0% {
                    transform: scale(0.95);
                    opacity: 0.8;
                }
                70% {
                    transform: scale(1.3);
                    opacity: 0;
                }
                100% {
                    transform: scale(0.95);
                    opacity: 0;
                }
            }

            @keyframes iconFloat {
                0%, 100% {
                    transform: translateY(0);
                }
                50% {
                    transform: translateY(-5px);
                }
            }

            /* Para pantallas pequeñas */
            @media (max-width: 480px) {
                .location-permission-card {
                    width: 95%;
                    bottom: 40%;
                    right: 0;
                    left: 0;
                    margin: 0 auto;
                }
            }

            .location-permission-card.closing {
                animation: modalExit 0.5s cubic-bezier(0.36, 0.07, 0.19, 0.97) forwards;
            }
        `;

        document.head.appendChild(styleElement);

        // Crear el contenedor del modal
        const modalContainer = document.createElement('div');
        modalContainer.innerHTML = modalHTML;
        document.body.appendChild(modalContainer.firstElementChild);
    } else {
        // Si ya existe, mostrarlo
        const modal = document.querySelector('.location-permission-card');
        modal.classList.remove('closing');
        modal.style.display = 'flex';
    }
}

// Función para ocultar el modal
function hideLocationModal() {
    const modal = document.querySelector('.location-permission-card');
    if (modal) {
        modal.classList.add('closing');
        setTimeout(() => {
            modal.style.display = 'none';
            modal.classList.remove('closing');
        }, 500);
    }
}

// Función para solicitar permisos de ubicación
function requestPermission() {
    // Agregar animación al botón al hacer clic
    const acceptButton = document.querySelector('.accept');
    if (acceptButton) {
        acceptButton.style.transform = 'scale(0.95)';
        setTimeout(() => {
            acceptButton.style.transform = '';
        }, 200);
    }

    navigator.geolocation.getCurrentPosition(
        function(position) {
            // Éxito: el usuario dio permiso
            console.log("Ubicación obtenida:", position.coords.latitude, position.coords.longitude);
            hideLocationModal();
            // Aquí puedes hacer lo que necesites con la ubicación
        },
        function(error) {
            console.error("Error al obtener la ubicación:", error.message);
            // Mantener el modal abierto si hay un error
        }
    );
}

// Función para rechazar el permiso
function rejectPermission() {
    // Agregar animación al botón al hacer clic
    const rejectButton = document.querySelector('.reject');
    if (rejectButton) {
        rejectButton.style.transform = 'scale(0.95)';
        setTimeout(() => {
            rejectButton.style.transform = '';
        }, 200);
    }

    console.log("Usuario rechazó manualmente el permiso de ubicación");
    hideLocationModal();
    // Aquí puedes implementar alguna lógica alternativa o mostrar otro mensaje
}
  
// Ejecutar la función cuando se carga la página
document.addEventListener("DOMContentLoaded", checkGeolocationPermission);
</script>
