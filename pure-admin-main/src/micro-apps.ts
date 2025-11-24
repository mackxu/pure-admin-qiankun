export default [
  {
    name: 'app1',
    entry: import.meta.env.VITE_APP1_ENTRY,
    container: '#micro-app',
    activeRule: '/child-app1'
  },
  {
    name: 'app2',
    entry: import.meta.env.VITE_APP2_ENTRY,
    container: '#micro-app',
    activeRule: '/child-app2'
  }
];
