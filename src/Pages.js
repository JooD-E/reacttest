import {
  Link,
  useLocation,
  Outlet
} from "react-router-dom"
/*
 Outlet은 정의한 router에서 특정 path에 해당하는 경로에 children이 있을때
*/
// 해당 컴포넌트를 렌더링 하도록 해주는 컴포넌트이다
// 반드시 부모 컴포넌트 내에서 정의해줘야 함
import $ from 'jquery';
export function Header() {
  return (
    <div>
      <h1>
        <Link to="/">
          WEBSITE
        </Link>
      </h1>
    </div>
  )
}
export function Navigation() {
$(function(){
        $("nav >a").on("mouseenter",function(){
         $(this).find("ul").stop().slideDown(500);
        });
    
        $("nav> a").on("mouseleave",function(){
          $(this).find("ul").stop().slideUp(500);
         });
      });

    return(
  <div className="menu">
   <nav>
   <Link className="ff" to="about">About
   <ul>
   <li><Link to="about/history">History</Link></li>
   <li><Link to="about/location">Location</Link></li>
   </ul>
   </Link>
   <Link to="events">Events
   <ul>
   <li><Link to="events/list1">list1</Link></li>
   <li><Link to="events/list2">list2</Link></li>
   <li><Link to="events/list3">list3</Link></li>
   </ul>
   </Link>
   <Link to="products">Products</Link>
   <Link to="contact">Contact Us</Link>   
  </nav>
  </div>  
   )
}
export function Home() {
  return(
    <div>
      <h2>Home 화면</h2>
      <div id="main">
<img src={process.env.PUBLIC_URL + "/img/full1.png"} alt="배너"/>
      </div>  
      <section>
       <h2>NEW</h2>
     <ul className="list">
<li>
<img src={process.env.PUBLIC_URL+"/img/list01.jpg"}/>
</li>
      <li><img src={process.env.PUBLIC_URL + "/img/list02.jpg"}/></li>
      <li><img src={process.env.PUBLIC_URL + "/img/list03.jpg"}/></li>
      <li><img src={process.env.PUBLIC_URL + "/img/list04.jpg"}/></li>
     </ul>
      </section>
<section id="best">
<h2>BEST</h2>
<ul className="list">
<li>
<img src={process.env.PUBLIC_URL + "/img/list1.jpg"}/>
</li>
      <li><img src={process.env.PUBLIC_URL + "/img/list2.jpg"}/></li>
      <li><img src={process.env.PUBLIC_URL + "/img/list3.jpg"}/></li>
      <li><img src={process.env.PUBLIC_URL + "/img/list4.jpg"}/></li>
      <li><img src={process.env.PUBLIC_URL + "/img/list5.jpg"}/></li>
      <li><img src={process.env.PUBLIC_URL + "/img/list6.jpg"}/></li>
      <li><img src={process.env.PUBLIC_URL + "/img/list7.jpg"}/></li>
      <li><img src={process.env.PUBLIC_URL + "/img/list8.jpg"}/></li>
</ul>
</section>      
    </div>
  )
}

export function About() {
  return (
    <div>
         <Outlet/>
    </div>
  )
}

export function History() {
  return (
    <section className="ab">
      <h2>Our History</h2>
      <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
      </p>
    </section>
  )
}

export function Location() {
  return (
    <section className="ab">
      <h2>Our Location</h2>
      <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
      </p>
    </section>
  )
}

export function Events() {
  return (
    <div>
        <Outlet/>
    </div>
  )
}

export function List1() {
  return (
    <section>
      <h2>Events List1</h2>
      <p>list1....</p>
    </section>
  )
}

export function List2() {
  return (
    <section>
      <h2>Events List2</h2>
      <p>list2....</p>
    </section>
  )
}
export function List3() {
  return (
    <section>
      <h2>Events List3</h2>
      <p>list3....</p>
    </section>
  )
}

export function Products() {
  return (
    <div>
      <h1>[Products]</h1>
      <p>Products..</p>
    </div>
  )
}

export function Contact() {
  return (
    <div>
      <h1>[Contact]</h1>
      <p>Contact..</p>
    </div>
  )
}

export function Footer() {
  return (
    <div>
      <p className="footer">
        <Link to="/">
          FOOTER
        </Link>
      </p>
    </div>
  )
}