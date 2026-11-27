import os from 'os';

export const dynamic = 'force-dynamic';

export default function Cloud() {
  const host = os.hostname();
  return (
    <>
      <h2>Cloud hosting</h2>
      <div className="card">
        <p>This page was served by the server named:</p>
        <h3>{host}</h3>
      </div>
      <div className="card">
        <p>
          Architecture: Internet, Azure Application Gateway, backend pool
          (virtual machine and scale set), Nginx, Next.js application.
        </p>
        <p>
          Refresh the page. When the Application Gateway shares requests
          between servers, the name above can change.
        </p>
      </div>
    </>
  );
}
