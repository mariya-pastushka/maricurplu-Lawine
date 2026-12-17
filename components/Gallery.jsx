"use client";
import {useCallback,useLayoutEffect,useRef,useState} from "react";
import {Icon} from "./Icons";

export default function Gallery({courses}){
  const track=useRef(null);
  const [current,setCurrent]=useState(0);
  const [firstVisible,setFirstVisible]=useState(courses.length);
  const count=courses.length;
  const items=[...courses,...courses,...courses];
  const step=useCallback(()=>{
    const [a,b]=track.current.children;
    return b.offsetLeft-a.offsetLeft;
  },[]);
  useLayoutEffect(()=>{
    const el=track.current;
    let timer;
    const jump=(index)=>el.scrollTo({left:index*step(),behavior:"instant"});
    const read=()=>{
      const index=Math.round(el.scrollLeft/step());
      setFirstVisible(index);
      setCurrent(index%count);
      clearTimeout(timer);
      timer=setTimeout(()=>{
        if(index<count || index>=2*count) jump(count+index%count);
      },140);
    };
    let previousWidth=el.clientWidth;
    const observer=new ResizeObserver(()=>{
      if(el.clientWidth!==previousWidth){
        previousWidth=el.clientWidth;
        jump(count);
      }
    });
    jump(count);
    read();
    observer.observe(el);
    el.addEventListener("scroll",read,{passive:true});
    return ()=>{el.removeEventListener("scroll",read);observer.disconnect();clearTimeout(timer);};
  },[count,step]);
  function move(delta){
    const width=step();
    const index=Math.round(track.current.scrollLeft/width);
    track.current.scrollTo({left:(index+delta)*width,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
  }
  return <section id="catalog" className="catalog" aria-labelledby="catalog-title">
    <div className="catalog-heading"><h2 id="catalog-title">Каталог курсов<span className="course-count" aria-label={count+" курса"}>{String(count).padStart(2,"0")}</span></h2>
    <div className="controls"><button type="button" aria-label="Предыдущий курс" onClick={()=>move(-1)}><Icon name="prev"/></button><button type="button" aria-label="Следующий курс" onClick={()=>move(1)}><Icon name="next"/></button></div></div>
    <div className="strip" ref={track} role="region" aria-label="Лента курсов" tabIndex={0} onKeyDown={e=>{
      if(e.key==="ArrowRight" || e.key==="ArrowLeft"){e.preventDefault();move(e.key==="ArrowRight"?1:-1);}
    }}>
      {items.map((course,i)=>{
        const visible=i>=firstVisible && i<firstVisible+count;
        return <a key={i} className={"course-card theme-"+course.slug} href={`/courses/${course.slug}/`} aria-hidden={visible?undefined:true} tabIndex={visible?0:-1}>
          <div className="card-art"><img src={course.cover} width="500" height="230" alt=""/></div>
          <div className="card-copy"><div><h3>{course.title}</h3><p>{course.topics}</p></div><span className="card-arrow"><Icon name="open" size={18}/></span></div>
        </a>
      })}
    </div>
    <div className="pagination" aria-label="Выбор курса">{courses.map((course,i)=><button key={course.slug} type="button" aria-label={"Показать курс «"+course.title+"»"} aria-current={i===current?"true":undefined} onClick={()=>move(i-current)}><span/></button>)}</div>
  </section>
}
