<!DOCTYPE html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Sistema Legislativo RPG</title>

    <!-- Tailwind por CDN -->
    <script src="https://cdn.tailwindcss.com"></script>
    <script>
      tailwind.config = {
        theme: {
          extend: {
            colors: {
              slate: {
                850: '#1e293b',
                900: '#0f172a',
                950: '#020617',
              }
            }
          }
        }
      }
    </script>

    <!-- JS compilado por Vite (ruta correcta para GitHub Pages) -->
    <script
      type="module"
      crossorigin
      src="/LEGIS/assets/index--ot78EIW.js"
    ></script>
  </head>

  <body class="bg-slate-950 text-slate-100 antialiased min-h-screen">
    <div id="root"></div>
  </body>
</html>
