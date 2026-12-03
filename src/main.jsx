import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles.css';

class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  componentDidCatch(error, info) {
    console.error('ArCon Studio render error:', error, info);
  }
  render() {
    if (this.state.hasError) {
      return <main style={{minHeight:'100vh',background:'#080808',color:'#f3f3ef',fontFamily:'Inter,system-ui,sans-serif',padding:'48px 24px',lineHeight:1.7}}>
        <h1 style={{fontSize:'28px'}}>ArCon Studio could not load</h1>
        <p>Something went wrong while rendering the page. Please stop the development server, run <code>npm install</code>, then <code>npm run dev</code>.</p>
        <pre style={{whiteSpace:'pre-wrap',color:'#aaa',border:'1px solid #333',padding:'16px',borderRadius:'12px'}}>{String(this.state.error)}</pre>
      </main>;
    }
    return this.props.children;
  }
}

const rootElement = document.getElementById('root');
if (!rootElement) {
  document.body.innerHTML = '<p style="padding:24px;font-family:system-ui">ArCon Studio setup issue: missing #root element in index.html.</p>';
} else {
  createRoot(rootElement).render(
    <React.StrictMode><AppErrorBoundary><App /></AppErrorBoundary></React.StrictMode>
  );
}
