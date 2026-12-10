function style(el, styles) {
  Object.assign(el.style, styles);
}

document.querySelectorAll('*').forEach(el => {
  style(el, {
    margin: '0',
    padding: '0',
    boxSizing: 'border-box'
  });
});
// nav bar
style(document.querySelector('.navbar'), {
  backgroundColor: '#1a1a2e',
  padding: '15px',
  textAlign: 'center',
  fontSize: '15px'
});
style(document.querySelector('.container-1'), {
  display: 'flex',
  justifyContent: 'space-between',
});
style(document.querySelector('.nav ul'), {
  display: 'flex',
  marginTop: '10px',

});
document.querySelectorAll('.nav a').forEach(link => {
  style(link, {
    textDecoration: 'none',
    color: '#fff',
    padding: '10px 15px',
  });
});

style(document.querySelector('.pre'), {
  backgroundColor: '#ff2e87',
  color: '#fff',
  padding: '10px 30px',
  borderRadius: '50px',
  textDecoration: 'none',
  marginLeft: '10px',
});

style(document.querySelector('.container-1 h1'), {
  backgroundImage: 'linear-gradient(to bottom right, #ff2e87, yellow)',
  backgroundClip: 'text',
  WebkitBackgroundClip: 'text',
  color: 'transparent',

  fontSize: '40px',
});

// hero
style(document.querySelector('.hero'), {
  display: 'block',
  position: 'relative'
});
style(document.querySelector('.hero-img'), {
  display: 'block',
  width: '100%',
});


style(document.querySelector('.container-2'), {
  position: 'absolute',
  top: '10%',
  left: '2%',
  zIndex: '1',
});


style(document.querySelector('.hero-text h2'), {
  color: 'white',
  fontSize: '80px',
});
style(document.querySelector('.hero-text p'), {
  color: 'white',
  fontSize: '30px',
  color: '#b3a4c8',
  marginTop: '20px',
});
style(document.querySelector('.hero-overlay'), {
  position: 'absolute',
  top: '0',
  right: '0',
  bottom: '0',
  left: '0',
  backgroundImage: 'linear-gradient(to right, rgba(0, 0, 0, 0.8), transparent)',
  zIndex: '1',
  pointerEvents: 'none'
});
style(document.querySelector('.btn-hero'), {
  backgroundColor: '#ff2e87',
  color: '#fff',
  padding: '10px 30px',
  borderRadius: '50px',
  textDecoration: 'none',
  fontSize: '30px',


});
style(document.querySelector('.btn-hero-1'), {
  color: '#ffb347',
  padding: '10px 30px',
  borderRadius: '50px',
  textDecoration: 'none',
  border: '2px solid #ffb347',
  fontSize: '30px',


});

style(document.querySelector('.hero-btn'), {
   display: 'flex',
   marginTop: '30px',
   gap: '10px', 
});
// univers card
style(document.querySelector('.univers-card'), {
   display: 'flex',
   alignItems: 'center',
   marginLeft: '50px',
   marginRight: '50px',
   justifyContent: 'space-between',
   gap: '20px',
});
document.querySelectorAll('.univers-card .card-img-top').forEach(link => {
  style(link, {
    borderRadius: '10px 10px 0 0',
    width: '100%',
  });
});
style(document.querySelector('.univers'), {
   backgroundColor: '#120a20',

});
style(document.querySelector('.univers-title'), {
   color: '#ffb347',
   padding: '40px 40px',
   fontSize: '30px',
});
document.querySelectorAll('.univers-card .card-body').forEach(link => {
  style(link, {
    
    color: '#fff',
    backgroundColor: '#24143c',
    padding: '20px 20px',
    fontSize: '20px',
    marginBottom: '20px',
    borderRadius: '0 0 10px 10px',

  });
});
// personal card
style(document.querySelector('.personnages-card'), {
   display: 'flex',
   alignItems: 'center',
   marginLeft: '50px',
   marginRight: '50px',
   justifyContent: 'space-between',
   gap: '20px',
   position: 'relative',
});
document.querySelectorAll('.personnages-card .card-img-bottom').forEach(link => {
  style(link, {
    borderRadius: '10px 10px 0 0',
    width: '100%',
  });
});
style(document.querySelector('.personnages'), {
   backgroundColor: '#120a20',
   height: '40vh',

});
style(document.querySelector('.personnages-title'), {
   color: '#ffb347',
   padding: '40px 40px',
   fontSize: '30px',
});
document.querySelectorAll('.personnages-card .card-body-personnages').forEach(link => {
  style(link, {
    color: '#fff',
    marginBottom: '20px',
    position: 'absolute',
    bottom: '-16px',
    zIndex: '1',
    padding: '10px 360px 0px 0px',

  });
});
document.querySelectorAll('.personnages-overlay').forEach(link => {
  style(link, {
  position: 'absolute',
  top: '0',
  right: '0',
  bottom: '0',
  left: '0',
  backgroundImage: 'linear-gradient(to right, rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0.8))',
  zIndex: '1',
  pointerEvents: 'none',
  padding: '10px 360px 0px 0px',
});
});
// Newsletter

style(document.querySelector('.news'), {
   backgroundColor: '#24143c',
   height: '25vh',

});
style(document.querySelector('.news h4'), {
   color: '#ffb347',
   padding: '40px 40px',
   fontSize: '30px',
});
style(document.querySelector('.news-form'), {
   display: 'flex',
   marginLeft: '30px',
   gap: '10px',

});

style(document.querySelector('.news-form input'), {
    height: '60px',
    width: '102rem',
    border: 'solid 1px #fff',
    borderRadius: '50px',
    fontSize: '20px',
    paddingLeft: '20px',
});

style(document.querySelector('.btn-news'), {
  backgroundColor: '#ff2e87',
  color: '#fff',
  padding: '10px 45px',
  borderRadius: '50px',
  textDecoration: 'none',
  fontSize: '30px',

});
// footer
style(document.querySelector('.footer'), {
   backgroundColor: '#120a20',  
  height: '5vh',
  fontSize: '25px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: '#668191',
});
















































// helper function
function style(el, styles) {
  if (!el) return;
  Object.assign(el.style, styles);
}

const screen = window.matchMedia('(max-width: 700px)');

function updateResponsiveStyles() {
  const isSmall = screen.matches;

  // navbar
  style(document.querySelector('.container-1'), {
    display: 'flex',
    flexDirection: isSmall ? 'column' : 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  });

  style(document.querySelector('.nav ul'), {
    display: 'flex',
    flexDirection: isSmall ? 'column' : 'row',
    marginTop: '10px',
    textAlign: isSmall ? 'center' : 'left',
  });

  // hero text
  style(document.querySelector('.hero-text h2'), {
    color: 'white',
    fontSize: isSmall ? '28px' : '80px',
  });

  style(document.querySelector('.hero-text p'), {
    color: '#b3a4c8',
    fontSize: isSmall ? '16px' : '30px',
    marginTop: '20px',
  });

  // hero buttons
  style(document.querySelector('.hero-btn'), {
    display: 'flex',
    flexDirection: isSmall ? 'column' : 'row',
    marginTop: '30px',
    gap: '10px',
  });

  style(document.querySelector('.btn-hero'), {
    fontSize: isSmall ? '16px' : '30px',
    padding: isSmall ? '8px 20px' : '10px 30px',
    // ... rest of your styles
  });

  // cards
  style(document.querySelector('.univers-card'), {
    display: 'flex',
    flexDirection: isSmall ? 'column' : 'row',
    marginLeft: isSmall ? '10px' : '50px',
    marginRight: isSmall ? '10px' : '50px',
    gap: '20px',
  });

  style(document.querySelector('.personnages-card'), {
    display: 'flex',
    flexDirection: isSmall ? 'column' : 'row',
    marginLeft: isSmall ? '10px' : '50px',
    marginRight: isSmall ? '10px' : '50px',
    gap: '20px',
  });

  // newsletter input
  style(document.querySelector('.news-form'), {
    display: 'flex',
    flexDirection: isSmall ? 'column' : 'row',
    marginLeft: isSmall ? '10px' : '30px',
    gap: '10px',
  });

  style(document.querySelector('.news-form input'), {
    width: isSmall ? '90%' : '102rem',
    height: isSmall ? '45px' : '60px',
    // ... rest
  });
}

updateResponsiveStyles();
screen.addEventListener('change', updateResponsiveStyles);