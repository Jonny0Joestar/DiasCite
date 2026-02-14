  ymaps.ready(init);
  function init() {
    var myMap = new ymaps.Map("map", {
      center: [43.238949, 76.889709], // Алматы координаты
      zoom: 11
    });

    // Адресті осында жазамыз
    let points = [
      {
        coords: [43.255, 76.850],
        title: "Алматы, мкрн Шугыла 340/35к10"
      },
      {
        coords: [43.262, 76.890],
        title: "Алматы, мкрн Шабыт 21"
      },
      {
        coords: [43.240, 76.920],
        title: "Алматы, Улица Рыскулова 102/3"
      }
    ];

    // Маркерлерді қосамыз
    points.forEach(point => {
      let placemark = new ymaps.Placemark(point.coords, {
        balloonContent: point.title
      }, {
        preset: 'islands#violetDotIcon'
      });
      myMap.geoObjects.add(placemark);
    });
  }