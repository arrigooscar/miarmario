# Mi Armario - React + Supabase + Gemini

## Instalación rápida

1. **Descarga esta carpeta completa: `miarmario-complete/`**

2. **Abre Terminal en esta carpeta y ejecuta:**

```bash
npm install
```

3. **Luego inicia el servidor:**

```bash
npm run dev
```

4. **Abre en el navegador:**
```
http://localhost:5173
```

## Credenciales (ya configuradas en .env.local)

- **Supabase:** wlsuyhuvtirgndvgnrwz.supabase.co
- **Gemini API:** Configurada

## Estructura de archivos

```
├── src/
│   ├── components/
│   │   ├── Auth.jsx (login/signup)
│   │   ├── MainApp.jsx (app principal)
│   │   ├── Toast.jsx
│   │   ├── atoms.jsx (componentes reutilizables)
│   │   └── views/
│   │       ├── SearchView.jsx
│   │       └── ... (resto de vistas)
│   ├── lib/
│   │   ├── supabase.js
│   │   ├── gemini.js
│   │   └── utils.js
│   ├── App.jsx
│   ├── constants.js
│   ├── main.jsx
│   └── index.html
├── index.html
├── package.json
├── vite.config.js
└── .env.local
```

## Próximos pasos

1. Crea una cuenta en la app
2. Empieza a subir prendas al inventario
3. Guarda outfits
4. Usa la búsqueda por color

¡Listo!
