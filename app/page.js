export default function Home() {
  return (
    <main style={{ padding: '2rem' }}>
      <h1>CVE-2025-66478 Test Application (Yarn PnP) (Yarn)</h1>
      <p>This is a test application for verifying the React2Shell vulnerability using Yarn Berry with PnP mode.</p>

      <div style={{ marginTop: '2rem' }}>
        <h2>Test Commands:</h2>
        <ul>
          <li><code>yarn test</code> - Check for vulnerabilities</li>
          <li><code>yarn fix</code> - Apply security patches</li>
        </ul>
      </div>

      <div style={{ marginTop: '2rem' }}>
        <h3>Package Versions:</h3>
        <pre style={{ background: '#f0f0f0', padding: '1rem', borderRadius: '4px' }}>
{JSON.stringify({
  next: process.env.npm_package_dependencies_next || 'unknown',
  react: process.env.npm_package_dependencies_react || 'unknown',
  'react-dom': process.env.npm_package_dependencies_react_dom || 'unknown',
}, null, 2)}
        </pre>
      </div>

      <div style={{ marginTop: '2rem', padding: '1rem', background: '#fff3cd', borderRadius: '4px' }}>
        <h3>Yarn PnP Mode:</h3>
        <ul>
          <li>Uses <code>.pnp.cjs</code> instead of <code>node_modules</code></li>
          <li>Packages stored in <code>.yarn/cache</code></li>
          <li>Configuration in <code>.yarnrc.yml</code> with <code>nodeLinker: pnp</code></li>
          <li>Tests scanner's ability to detect vulnerabilities without <code>node_modules</code></li>
          <li><code>yarn list</code> behaves differently in Yarn Berry</li>
        </ul>
      </div>

      <div style={{ marginTop: '2rem', padding: '1rem', background: '#f8d7da', borderRadius: '4px' }}>
        <h3>Scanner Challenges:</h3>
        <ul>
          <li>No <code>node_modules/next/package.json</code> to check</li>
          <li>Must parse <code>.pnp.cjs</code> or use <code>yarn info</code></li>
          <li>Version resolution can fail silently</li>
          <li>Different output format from <code>yarn list</code> in Yarn 2+</li>
        </ul>
      </div>
    </main>
  )
}
