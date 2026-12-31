import {useState,useEffect,useRef} from 'react'
import {Pause,Play,ZoomIn} from 'lucide-react'
import {cdnAsset} from '../utils/cdnAccel'

type Preview = (item:{image:string;title:string})=>void
const stages=['径向模型','三相绕组','槽内排线','材料参数','求解设置','磁场分布','驱动数据','转矩数据','转矩曲线','功率曲线']

function useVisible(){
  const ref=useRef<HTMLDivElement>(null)
  const [visible,setVisible]=useState(false)
  useEffect(()=>{
    const io=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting))
    if(ref.current) io.observe(ref.current)
    return ()=>io.disconnect()
  },[])
  return {visible,ref}
}
function usePlay(){
  return useState(()=>typeof window!=='undefined' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
}
export function Film({name,title,preview}:{name:string;title:string;preview:Preview}){
  const {ref,visible}=useVisible()
  const [playing,setPlaying]=usePlay()
  const [step,setStep]=useState(0)
  const motor=name==='motor'
  useEffect(()=>{
    if(!motor||!visible||!playing)return
    const id=setInterval(()=>setStep(i=>(i+1)%stages.length),2700)
    return ()=>clearInterval(id)
  },[motor,visible,playing])
  const base='./assets/demo/'+name
  const rawImage=base+(motor?'-'+step+'.jpg':visible&&playing?'.webp':'.jpg')
  const image=cdnAsset(rawImage)
  return <div ref={ref} className={'film '+name}>
    <div className="film-frame">
      <button className="enlarge" onClick={()=>preview({image,title:motor?title+' · '+stages[step]:title})} aria-label={'放大'+title}>
        <img src={image} alt={title} decoding="async" />
        <ZoomIn size={16}/>
      </button>
      <button className="toggle" aria-label={(playing?'停止':'播放')+title} onClick={()=>setPlaying(!playing)}>
        {playing?<Pause size={14} fill="currentColor"/>:<Play size={14} fill="currentColor"/>}
      </button>
    </div>
    {motor&&<div className="steps">{stages.map((s,i)=><button key={s} aria-pressed={step===i} onClick={()=>{setStep(i);setPlaying(false)}}>{s}</button>)}</div>}
  </div>
}

export function Bench({preview}:{preview:Preview}){
  return <section className="bench precision-card" id="bench">
    <div className="bench-head"><h4>6 kg 负载测试</h4><span>RV6010　/　闭环控制</span></div>
    <div className="test-grid">
      <div>
        <h5>速度环 · 发热测试<span>6kg负载及300RPM输入端转速<b className="inline-block font-medium">持续30分钟，</b><strong className="inline-block">温控在60℃以下</strong></span></h5>
        <Film name="speed" title="速度环发热测试 · 转速与温度回读" preview={preview}/>
      </div>
      <div>
        <h5>位置环 · 水平定位<span>上位机回读输出角与 q 轴电流</span></h5>
        <div className="pair">
          <Film name="position" title="位置环水平定位" preview={preview}/>
          <div className="readback">
            <Film name="host" title="位置环回读 · 输出角与 q 轴电流" preview={preview}/>
            <p>目标角设为 <strong>0°</strong>。对照输出角与目标角，观察负载臂回到水平位置时的电流变化。</p>
          </div>
        </div>
      </div>
    </div>
  </section>
}
