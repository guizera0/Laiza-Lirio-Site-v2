// Altere os dados aqui. Novas coleções entram na mesma oferta.
window.SITE = {
  price: 37,
  checkout: '', // URL real do checkout
  video: '', // URL de vídeo MP4 ou embed YouTube/Vimeo
  support: '', // URL real de suporte
  instagram: '',
  accessPeriod: '', // prazo real de acesso
  guarantee: '', // condições reais de garantia
  delivery: 'Receba as instruções de acesso após a compra.',
  collections: [
    {name:'Coleção Blue', description:'Editorial, sofisticada e atemporal.', count:57, cover:'assets/blue/5.webp', images:Array.from({length:53},(_,i)=>`assets/blue/${i+5}.webp`), status:'available', palette:['#1C2A3A','#7A5A40','#BF9468','#C9B8A2','#E6DCCD','#F6F1EA']}
  ],
  testimonials: [], // {name:'Nome', text:'Depoimento autorizado'}
  upcoming: true
};
