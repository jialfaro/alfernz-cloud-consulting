# ALFERNZ Serverless Backend

Backend construido con **Serverless Framework v3** y **Node.js 20** para exponer:

1. **POST /forms/contact** – Registra mensajes del formulario de contacto en DynamoDB.
2. **POST /forms/newsletter** – Guarda suscripciones al newsletter.
3. **GET /content/{section}** – Devuelve contenido dinámico (p.ej. `inicio`, `servicios`, `equipo`) parametrizado por ambiente.

## Requisitos

- Node.js ≥ 20
- Una cuenta AWS con credenciales configuradas (perfil default o variables `AWS_ACCESS_KEY_ID/AWS_SECRET_ACCESS_KEY`).
- [Serverless Framework](https://www.serverless.com/) (se incluye como dependencia, pero puedes instalarlo globalmente si prefieres).

## Instalación

```bash
cd backend
npm install
```

## Estructura y ambientes

El archivo `serverless.yml` define dinámicamente los recursos usando prefijos `dev`, `test` y `prod`.  
Cada stage carga su contenido desde `src/config/<stage>.json`.

| Stage | Prefijo de recursos | Tablas DynamoDB                          |
|-------|---------------------|------------------------------------------|
| dev   | `dev-alfernz`       | `dev-alfernz-contact`, `dev-alfernz-newsletter` |
| test  | `test-alfernz`      | `test-alfernz-contact`, `test-alfernz-newsletter` |
| prod  | `prod-alfernz`      | `prod-alfernz-contact`, `prod-alfernz-newsletter` |

## Comandos útiles

```bash
# Desplegar según el ambiente requerido
npm run deploy:dev
npm run deploy:test
npm run deploy:prod

# Eliminar un stack específico
npm run remove:dev
```

También puedes invocar manualmente:

```bash
npx serverless deploy --stage prod --region us-east-1
```

## Endpoints esperados

| Método | Ruta / Ejemplo                       | Descripción                                   |
|--------|--------------------------------------|-----------------------------------------------|
| GET    | `/content/inicio`                    | Retorna el contenido de la sección `inicio`.  |
| GET    | `/content/all`                       | Retorna todas las secciones configuradas.     |
| POST   | `/forms/contact`                     | Guarda `name`, `email`, `subject`, `message`. |
| POST   | `/forms/newsletter`                  | Registra `email`.                              |

Todas las respuestas incluyen CORS habilitado para integrarse con el frontend Angular.

## Configuración de contenido

Modifica o extiende la información expuesta al sitio editando los archivos:

- `src/config/dev.json`
- `src/config/test.json`
- `src/config/prod.json`

Cada archivo contiene un objeto `sections` donde puedes añadir nuevas claves (por ejemplo `testimonios`). El endpoint `/content/{section}` devolverá exactamente ese bloque.

## Próximos pasos

- Integrar AWS SES o SNS si deseas enviar correos reales a partir de los formularios.
- Añadir autenticación (API Keys o Cognito) si los endpoints deben protegerse.
- Automatizar despliegues con GitHub Actions apuntando a `npm run deploy:<stage>`.
