import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./App.css";

export default function CoffeeApp() {
  const [showHot, setShowHot] = useState(false);
  const [showCold, setShowCold] = useState(false);

  const hotProducts = [
    { id: 1, name: "Espresso", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Tazzina_di_caff%C3%A8_a_Ventimiglia.jpg/500px-Tazzina_di_caff%C3%A8_a_Ventimiglia.jpg" },
    { id: 2, name: "Cappuccino", img: "https://images.ctfassets.net/0e6jqcgsrcye/6Dnzkf1ylG7IxDRG9Ez1Ia/0db4f0be1ff6199ae89afa4a0ae26687/How_to_make_a_perfect_cappuccino_at_home.jpg" },
    { id: 3, name: "Latte", img: "https://www.smells-like-home.com/wp-content/uploads/2022/04/Vanilla-Latte-8-copy.jpg" },
    { id: 4, name: "Mocha", img: "https://www.folgerscoffee.com/folgers/recipes/_Hero%20Images/Detail%20Pages/5598/image-thumb__5598__responsive_3398_JPEG/MochaIced-hero.35dcaff7.jpg" },
    { id: 5, name: "Macchiato", img: "https://thelittlestcrumb.com/wp-content/uploads/salted-caramel-macchiato-featured-image-1.jpg" },
    { id: 6, name: "Flat White", img: "https://coffeedog.cz/wp-content/uploads/2025/04/jak-pripravit-flat-white.webp" },
    { id: 7, name: "Americano", img: "https://majestycoffee.com/cdn/shop/articles/americano_b74a8154-454b-4f74-9a6c-95fbc4152ed3.jpg?v=1684048195" },
    { id: 8, name: "Turkish coffee", img: "https://foolproofliving.com/wp-content/uploads/2016/02/05-8434-post/How-to-make-Turkish-Coffee-2-11158-Edit-3.jpg" },
    { id: 9, name: "Irish coffee", img: "https://cdn.shortpixel.ai/spai/q_lossless+ret_img+to_webp/imbibemagazine.com/wp-content/uploads/2010/08/irish-coffee-crdt-Alex-Attikov-Osyka-scaled.jpg" },
    
  ];

  const coldProducts = [
    { id: 1, name: "Iced Latte", img: "https://thissillygirlskitchen.com/wp-content/uploads/2024/12/Iced-Caramel-Latte-Recipe-10.jpg" },
    { id: 2, name: "Cold Brew", img: "https://ineffablecoffee.com/cdn/shop/articles/blog-ineffablecoffee-roasters-cafe-cold-brew-00_84027c2f-1d84-4abd-8d31-fdac4ece79ec.jpg?v=1751451469&width=2048" },
    { id: 3, name: "Frappe", img: "https://theallnaturalvegan.com/wp-content/uploads/2024/10/hazelnut-frappe-featured-image.jpg" },
    { id: 4, name: "Iced Mocha", img: "https://www.orchidsandsweettea.com/wp-content/uploads/2022/03/Chocolate-Iced-Latte-3-of-6-e1647455475532.jpg" },
    { id: 5, name: "Iced Americano", img: "https://mocktail.net/wp-content/uploads/2022/03/homemade-Iced-Americano-recipe_1ig.jpg" },
    { id: 6, name: "Iced Cappuccino", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTA3fWppS0PgONUPLLYBPb4y9pN7BuF2mE2RQ&s" },
    { id: 7, name: "Affogato", img: "https://www.lotusbiscoff.com/sites/default/files/2023-01/BISCOFF%20AFFOGATO-340%201x1.jpg" },
    { id: 8, name: "iced Caramel Macchiato", img: "https://iswari.s3.eu-west-3.amazonaws.com/blog/2r0p0a-.jpg" },
    { id: 9, name: "Nitro cold brew", img: "https://popmenucloud.com/cdn-cgi/image/width%3D1200%2Cheight%3D1200%2Cfit%3Dscale-down%2Cformat%3Dauto%2Cquality%3D60/qygwsptl/054a2236-0a4d-4df0-9836-de7fca8aad98.jpg" },
    
  ];

  return (
    <div className="app">
      <h1 className="title">Coffee</h1>

      <div className="buttons">
        <button onClick={() => setShowHot(!showHot)}>Hot</button>
        <button onClick={() => setShowCold(!showCold)}>Cold</button>
      </div>

      {}
      {showHot ? (
        <div className="swiper-box">
          <h2>Hot Coffee</h2>
          <Swiper
            modules={[Navigation, Pagination]}
            navigation={true}
            pagination={{ clickable: true }}
            spaceBetween={20}
            slidesPerView={3}     
            slidesPerGroup={3}   
          >
            {hotProducts.map((product) => (
              <SwiperSlide key={product.id}>
                <div className="card">
                  <img src={product.img} alt={product.name} />
                  <p>{product.name}</p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      ) : null}

      {}
      {showCold ? (
        <div className="swiper-box">
          <h2>Cold Coffee</h2>
          <Swiper
            modules={[Navigation, Pagination]}
            navigation={true}
            pagination={{ clickable: true }}
            spaceBetween={20}
            slidesPerView={3}
            slidesPerGroup={3}
          >
            {coldProducts.map((product) => (
              <SwiperSlide key={product.id}>
                <div className="card">
                  <img src={product.img} alt={product.name} />
                  <p>{product.name}</p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      ) : null}
    </div>
  );
}