function Card({ kicker, title, lines, tone = 'cream' }) {
  const tones = {
    cream: 'bg-cream-soft',
    mint: 'bg-[#d8e7e2]',
    mauve: 'bg-[#e7d4e8]',
  };

  return (
    <article className={`rounded-2xl border border-plum/15 px-3.5 py-3 ${tones[tone]}`}>
      <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-mauve">{kicker}</p>
      <h4 className="mt-1 font-display text-[15px] font-semibold leading-tight text-plum-deep">{title}</h4>
      <ul className="mt-1.5 space-y-0.5">
        {lines.map((line) => (
          <li key={line} className="text-[12px] leading-snug text-plum">
            {line}
          </li>
        ))}
      </ul>
    </article>
  );
}

function Band({ index, title, children }) {
  return (
    <section className="rounded-3xl border border-plum/10 bg-cream px-4 py-3.5">
      <div className="mb-3 flex items-center gap-2.5">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-plum font-sans text-[12px] font-bold text-cream">
          {index}
        </span>
        <h3 className="font-display text-[18px] leading-tight text-plum-deep">{title}</h3>
      </div>
      {children}
    </section>
  );
}

export default function AwsArchitectureDiagram() {
  return (
    <div className="space-y-3 bg-cream-soft p-4 text-plum sm:p-5" role="img" aria-label="Diagrama de arquitectura AWS de PinWand en us-east-1">
      <header className="flex items-end justify-between gap-4 px-1">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-plum">PinWand · Producción</p>
          <p className="mt-1 font-display text-[26px] leading-none text-plum-deep">La nube vestida por capas</p>
        </div>
        <p className="shrink-0 text-[11px] font-bold text-plum">us-east-1 · diciembre 2026</p>
      </header>

      <Band index="1" title="Entrada y frontend · CloudFront + Nginx + React">
        <div className="grid items-stretch gap-2 lg:grid-cols-[0.8fr_auto_1fr_auto_1.7fr]">
          <Card
            kicker="Visitante"
            title="Navegador"
            lines={['HTTPS hasta el borde.', 'La página y /api salen por el mismo dominio.']}
          />
          <div className="hidden items-center justify-center text-xl text-plum lg:flex" aria-hidden="true">
            →
          </div>
          <Card
            tone="mint"
            kicker="Borde"
            title="Amazon CloudFront"
            lines={['CDN y certificado HTTPS.', 'Origen HTTP en el puerto 80.']}
          />
          <div className="hidden items-center justify-center text-xl text-plum lg:flex" aria-hidden="true">
            →
          </div>
          <div className="rounded-2xl bg-plum-deep p-3 text-cream-soft">
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-mint">
              EC2 t3.small · Ubuntu · Docker Compose · subred pública
            </p>
            <div className="mt-2 grid gap-2 sm:grid-cols-2">
              <div className="rounded-xl bg-plum px-3 py-2.5">
                <p className="font-display text-[16px] text-cream">frontend</p>
                <p className="mt-1 text-[12px] text-cream-soft">Nginx + React</p>
                <p className="text-[12px] text-mint">Redirige /api al backend</p>
              </div>
              <div className="rounded-xl bg-plum px-3 py-2.5">
                <p className="font-display text-[16px] text-cream">backend</p>
                <p className="mt-1 text-[12px] text-cream-soft">Node.js + Express</p>
                <p className="text-[12px] text-mint">Rol pinwand-ec2-role · IMDSv2</p>
              </div>
            </div>
          </div>
        </div>
      </Band>

      <Band index="2" title="Backend e IA · Node.js + Express + Amazon Bedrock">
        <div className="grid gap-2 lg:grid-cols-3">
          <Card
            tone="mauve"
            kicker="Amazon Bedrock"
            title="Nova 2 Lite, Guardrails y Stability"
            lines={[
              'Nova 2 Lite: chat de estilo y consejo diario.',
              'Guardrails filtra el contenido del chat.',
              'Stability quita el fondo de las prendas.',
            ]}
          />
          <Card
            kicker="APIs externas"
            title="Clima, login, prueba y tienda"
            lines={['OpenWeather para el clima.', 'Google OAuth para el login.', 'LightX try-on · Channel3 / ScrapingBee.']}
          />
          <Card
            tone="mint"
            kicker="Sin llaves en disco"
            title="La instancia pide credenciales"
            lines={['IAM Role pinwand-ec2-role.', 'IMDSv2, sin access keys estáticas.', 'Misma EC2 que el frontend.']}
          />
        </div>
      </Band>

      <Band index="3" title="Datos, almacenamiento y el correo de las 07:00">
        <div className="grid gap-2 lg:grid-cols-3">
          <Card
            kicker="Amazon RDS"
            title="PostgreSQL 16"
            lines={['db.t4g.micro · SQL :5432.', 'Cifrada con AWS KMS.', 'Inventario, outfits y cuentas.']}
          />
          <Card
            tone="mint"
            kicker="Amazon S3 · pinwand-media-mib"
            title="prendas/ · outfits/ · thumbs/"
            lines={['Cada foto nueva dispara un evento.', 'Lambda pinwand-thumbnails deja la miniatura en thumbs/.']}
          />
          <Card
            tone="mauve"
            kicker="Cada mañana"
            title="EventBridge → Lambda → SES"
            lines={['Scheduler 07:00, hora de La Paz.', 'outfit-del-dia llama a GET /internal/resumen-diario y envía el correo.']}
          />
        </div>
      </Band>

      <Band index="4" title="CI/CD, seguridad y observabilidad">
        <div className="grid gap-2 lg:grid-cols-[1.4fr_0.8fr]">
          <div className="rounded-2xl bg-plum-deep px-4 py-3 text-cream-soft">
            <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-mint">Pipeline sin llaves</p>
            <p className="mt-2 text-[13px] leading-relaxed">GitHub Actions autentica con OIDC · pinwand-github-deploy</p>
            <p className="text-[13px] leading-relaxed text-cream">docker push a Amazon ECR</p>
            <p className="text-[13px] leading-relaxed text-mint">SSM Run Command ejecuta deploy.sh en la EC2</p>
          </div>
          <Card
            kicker="Operación"
            title="Ver, alertar y auditar"
            lines={['Parameter Store /pinwand/prod.', 'CloudWatch: logs, 5 alarmas y dashboard.', 'SNS · CloudTrail · Budgets en $20.']}
          />
        </div>
      </Band>
    </div>
  );
}
