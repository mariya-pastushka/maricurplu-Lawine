export function Flake({size=22}) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 40 40" fill="none">
    <path d="M20 6v28M8 13l24 14M8 27l24-14" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round"/>
  </svg>
}
export function Icon({name,size=20}) {
  const paths={
    next:<path d="M4 12h15m-6-6 6 6-6 6"/>,
    prev:<path d="M20 12H5m6-6-6 6 6 6"/>,
    open:<path d="M6 18 18 6M7 6h11v11"/>,
    whatsapp:<><path d="M20.6 11.4a8.6 8.6 0 0 1-12.8 7.5L3 20.2l1.3-4.7a8.6 8.6 0 1 1 16.3-4.1Z"/><path d="M8.4 7.1c.4-.4.9-.3 1.1.2l.9 1.9c.2.5-.2.9-.7 1.4.6 1.4 1.8 2.5 3.2 3 .6-.6 1-1.3 1.4-1.1l2 .9c.6.2.5.8.3 1.3-.4 1.1-1.4 1.6-2.6 1.3-3.4-.9-6.2-3.3-7-6.5-.2-.9.6-2 1.4-2.4Z" fill="currentColor" stroke="none"/></>,
    telegram:<path d="m2.8 10.9 17.8-7.1c.6-.2 1 .1.8.9l-3.1 15.1c-.1.7-.6 1-1.2.6l-5.4-3.9-2.6 2.4.4-4.4 8.2-7.4c.3-.3.1-.4-.2-.2l-10 6.2-4.5-1.5c-.6-.2-.7-.5-.2-.7Z" fill="currentColor" stroke="none"/>
  };
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}
