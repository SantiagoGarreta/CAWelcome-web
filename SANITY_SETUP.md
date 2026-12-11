# Probar Sanity gratis

1. Creá una cuenta en [sanity.io](https://www.sanity.io/) y un proyecto nuevo con el plan **Free**. Elegí un dataset público llamado `production`.
2. Copiá el **Project ID** desde [Sanity Manage](https://www.sanity.io/manage). En la raíz de este proyecto, creá `.env.local` a partir de `.env.example` y completá `NEXT_PUBLIC_SANITY_PROJECT_ID`. El ID y el nombre del dataset no son secretos; nunca pongas un token de administración en variables `NEXT_PUBLIC_`.
3. Ejecutá `npm install` y `npm run dev`. Entrá en `http://localhost:3000/studio` e iniciá sesión con la misma cuenta. Si Sanity rechaza el origen local, agregá `http://localhost:3000` en **API > CORS origins** del proyecto en Sanity Manage, con credenciales permitidas.
4. Creá una **Noticia**, completá todos los campos y pulsá **Publish**. La noticia aparecerá en la portada, en `/noticias` y en su propia URL. Las noticias existentes siguen visibles. En desarrollo se actualiza al recargar; en producción puede demorar aproximadamente un minuto.

En producción, agregá las dos variables de `.env.example` al hosting y registrá el dominio del sitio en **API > CORS origins** para usar `/studio` allí. El plan gratuito usa un dataset público; las noticias publicadas se pueden leer sin iniciar sesión, pero editar requiere la cuenta administradora.
