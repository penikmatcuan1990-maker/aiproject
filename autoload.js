
(function () {
  const urls = [
    "https://otieu.com/4/9239781"
  ];

  let index = 0;

  function openNextTab() {
    const url = urls[index];
    window.open(url, '_blank');
    console.log(`Opened: ${url}`);
    index = (index + 1) % urls.length;
  }

  window.onload = () => {
    openNextTab();  
    setInterval(openNextTab, 10000);  
  };
})();