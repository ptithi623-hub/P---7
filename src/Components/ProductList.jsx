import React, { useState } from "react";

function ProductList() {
  const products = [
    {
      name: "AirPods",
      price: "₹2,999",
      icon: "🎧",
      type: "AUDIO",
      color: "#e8f4ff",
      description: "Wireless sound with a clean and comfortable design.",
    },
    {
      name: "Smart Watch",
      price: "₹3,499",
      icon: "⌚",
      type: "WEARABLE",
      color: "#f0ebff",
      description: "Track your day with a smarter everyday companion.",
    },
    {
      name: "Camera",
      price: "₹8,999",
      icon: "📷",
      type: "CREATIVE",
      color: "#fff2e6",
      description: "Capture your favourite moments with clarity.",
    },
    {
      name: "Speaker",
      price: "₹1,799",
      icon: "🔊",
      type: "AUDIO",
      color: "#e9faf2",
      description: "Compact design with room-filling sound.",
    },
  ];

  const [selected, setSelected] = useState(0);

  const product = products[selected];

  return (
    <div className="page">

      {/* Decorative elements */}
      <div className="dot dot1"></div>
      <div className="dot dot2"></div>
      <div className="line"></div>

      {/* Top */}
      <div className="top">
        <div>
          <span>01 / 04</span>
          <h1>WELCOME<br /><i>TO OUR STORE.</i></h1>
        </div>

        <div className="mini">
          PRODUCT<br />
          COLLECTION
        </div>
      </div>

      {/* Main Area */}
      <div className="showcase">

        {/* Left Product Navigation */}
        <div className="productMenu">

          <p>EXPLORE</p>

          {products.map((item, index) => (
            <button
              key={item.name}
              onClick={() => setSelected(index)}
              className={
                selected === index
                  ? "menuItem selected"
                  : "menuItem"
              }
            >
              <span>0{index + 1}</span>

              <strong>{item.name}</strong>

              <small>{item.type}</small>

              {selected === index && (
                <b>→</b>
              )}
            </button>
          ))}

        </div>

        {/* Center Product */}
        <div
          className="productStage"
          style={{
            background: product.color,
          }}
        >

          <div className="circleRing"></div>

          <span className="floatingText">
            SELECTED
          </span>

          <div className="productIcon">
            {product.icon}
          </div>

          <div className="productNumber">
            0{selected + 1}
          </div>

        </div>

        {/* Product Information */}
        <div className="information">

          <span className="type">
            {product.type}
          </span>

          <h2>{product.name}</h2>

          <p>{product.description}</p>

          <div className="price">
            <small>PRICE</small>
            <strong>{product.price}</strong>
          </div>

          <button className="discover">
            DISCOVER PRODUCT
            <span>↗</span>
          </button>

        </div>

      </div>

      {/* Bottom */}
      <div className="bottom">

        <span>SCROLL TO EXPLORE</span>

        <div className="progress">
          {products.map((_, index) => (
            <span
              key={index}
              className={
                selected === index
                  ? "active"
                  : ""
              }
              onClick={() => setSelected(index)}
            ></span>
          ))}
        </div>

        <span>2026 COLLECTION</span>

      </div>

      <style>{`

        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          font-family: Arial, sans-serif;
        }

        /* PAGE */

        .page {
          min-height: 100vh;
          padding: 45px 7%;

          position: relative;
          overflow: hidden;

          background: #fbfcfd;

          color: #293846;
        }

        /* DECORATION */

        .dot {
          position: absolute;
          border-radius: 50%;
          opacity: .6;
        }

        .dot1 {
          width: 260px;
          height: 260px;

          background: #edf7ff;

          left: -130px;
          bottom: -80px;
        }

        .dot2 {
          width: 180px;
          height: 180px;

          background: #f3edff;

          right: -70px;
          top: -50px;
        }

        .line {
          position: absolute;

          width: 1px;
          height: 100%;

          left: 50%;

          top: 0;

          background: #edf0f2;

          opacity: .7;
        }

        /* TOP */

        .top {
          max-width: 1200px;
          margin: auto;

          display: flex;
          justify-content: space-between;

          position: relative;
          z-index: 2;
        }

        .top span {
          color: #a1acb5;

          font-size: 8px;

          letter-spacing: 2px;
        }

        .top h1 {
          margin: 12px 0 0;

          font-size: 47px;

          line-height: .95;

          letter-spacing: -2px;

          font-weight: 700;
        }

        .top h1 i {
          color: #8ca4b7;

          font-weight: 400;
        }

        .mini {
          color: #a1acb5;

          font-size: 7px;

          line-height: 1.6;

          letter-spacing: 2px;

          text-align: right;
        }

        /* SHOWCASE */

        .showcase {
          max-width: 1200px;

          min-height: 480px;

          margin: 45px auto 20px;

          display: grid;

          grid-template-columns:
            190px 1fr 260px;

          align-items: center;

          gap: 35px;

          position: relative;
          z-index: 2;
        }

        /* MENU */

        .productMenu > p {
          color: #a4afb8;

          font-size: 7px;

          letter-spacing: 3px;

          margin-bottom: 18px;
        }

        .menuItem {
          width: 100%;

          display: grid;

          grid-template-columns: 25px 1fr 45px;

          align-items: center;

          padding: 15px 5px;

          background: transparent;

          border: none;

          border-bottom: 1px solid #edf0f2;

          text-align: left;

          cursor: pointer;

          color: #a3adb6;

          transition: .3s;
        }

        .menuItem span {
          font-size: 7px;
        }

        .menuItem strong {
          font-size: 11px;

          color: #667582;

          font-weight: 500;
        }

        .menuItem small {
          font-size: 6px;

          letter-spacing: 1px;

          text-align: right;
        }

        .menuItem b {
          position: absolute;

          margin-left: 160px;

          color: #6d8fa8;
        }

        .menuItem:hover strong {
          color: #34495a;
        }

        .menuItem.selected {
          border-bottom-color: #91aabd;
        }

        .menuItem.selected strong {
          color: #293d4d;

          font-weight: bold;
        }

        /* PRODUCT STAGE */

        .productStage {
          width: 330px;
          height: 330px;

          justify-self: center;

          border-radius: 50%;

          display: flex;

          align-items: center;
          justify-content: center;

          position: relative;

          transition:
            background .5s ease,
            transform .4s ease;

          box-shadow:
            0 25px 60px rgba(80,100,120,.08);
        }

        .circleRing {
          position: absolute;

          width: 275px;
          height: 275px;

          border: 1px solid rgba(255,255,255,.9);

          border-radius: 50%;
        }

        .productIcon {
          font-size: 115px;

          filter:
            drop-shadow(
              0 20px 15px
              rgba(50,70,90,.13)
            );

          animation: productIn .5s ease;
        }

        @keyframes productIn {

          from {
            opacity: 0;
            transform: scale(.7) rotate(-10deg);
          }

          to {
            opacity: 1;
            transform: scale(1) rotate(0);
          }

        }

        .floatingText {
          position: absolute;

          top: 45px;

          color: rgba(70,90,110,.45);

          font-size: 6px;

          letter-spacing: 3px;
        }

        .productNumber {
          position: absolute;

          bottom: 43px;

          color: rgba(70,90,110,.4);

          font-size: 8px;
        }

        /* INFORMATION */

        .information {
          position: relative;
        }

        .type {
          color: #91a7b7;

          font-size: 7px;

          letter-spacing: 3px;
        }

        .information h2 {
          margin: 10px 0;

          font-size: 35px;

          color: #2d4050;
        }

        .information p {
          color: #8b98a3;

          font-size: 10px;

          line-height: 1.7;

          max-width: 220px;
        }

        .price {
          margin-top: 25px;
        }

        .price small {
          display: block;

          color: #a4afb7;

          font-size: 6px;

          letter-spacing: 2px;
        }

        .price strong {
          display: block;

          margin-top: 5px;

          font-size: 22px;

          color: #34495a;
        }

        /* BUTTON */

        .discover {
          margin-top: 25px;

          padding: 12px 15px;

          border: 1px solid #dfe7ec;

          background: white;

          border-radius: 10px;

          color: #526879;

          font-size: 8px;

          letter-spacing: 1px;

          cursor: pointer;

          transition: .3s;
        }

        .discover span {
          margin-left: 15px;

          font-size: 14px;
        }

        .discover:hover {
          background: #34495a;

          color: white;

          transform: translateX(5px);
        }

        /* BOTTOM */

        .bottom {
          max-width: 1200px;

          margin: auto;

          padding-top: 20px;

          border-top: 1px solid #edf0f2;

          display: flex;

          justify-content: space-between;

          align-items: center;

          color: #a5afb7;

          font-size: 6px;

          letter-spacing: 2px;

          position: relative;
          z-index: 2;
        }

        /* PROGRESS */

        .progress {
          display: flex;

          gap: 7px;
        }

        .progress span {
          width: 25px;
          height: 3px;

          background: #e1e6ea;

          cursor: pointer;

          transition: .3s;
        }

        .progress span.active {
          width: 45px;

          background: #7998ad;
        }

        /* TABLET */

        @media (max-width: 950px) {

          .showcase {
            grid-template-columns:
              150px 1fr;

          }

          .information {
            grid-column: 1 / 3;

            text-align: center;
          }

          .information p {
            margin: auto;
          }

          .productStage {
            width: 280px;
            height: 280px;
          }

        }

        /* MOBILE */

        @media (max-width: 650px) {

          .page {
            padding: 30px 20px;
          }

          .top h1 {
            font-size: 36px;
          }

          .showcase {
            grid-template-columns: 1fr;

            gap: 25px;
          }

          .productMenu {
            order: 2;
          }

          .productStage {
            order: 1;

            width: 250px;
            height: 250px;
          }

          .information {
            order: 3;

            text-align: center;
          }

          .information p {
            margin: auto;
          }

          .bottom {
            margin-top: 25px;
          }

          .bottom > span:first-child {
            display: none;
          }

          .line {
            display: none;
          }

        }

      `}</style>

    </div>
  );
}

export default ProductList;