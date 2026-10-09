import { useId } from 'react';
import type { EquipmentId } from '@/lib/lab/equipment';

type Props = { id: EquipmentId; powered?: boolean; running?: boolean; large?: boolean };
const repeat = (n: number, render: (i:number)=>React.ReactNode) => Array.from({length:n},(_,i)=>render(i));
export function EquipmentArt({id,powered=true,running=false,large=false}:Props) {
 const uid=useId().replace(/:/g,'');
 const metal=`${uid}-metal`, side=`${uid}-side`, pale=`${uid}-pale`;
 const fillMetal=`url(#${metal})`, fillPale=`url(#${pale})`, fillSide=`url(#${side})`;
 const led = powered ? 'var(--energized)' : 'var(--inactive)';
 const screw=(x:number,y:number)=> <g><circle cx={x} cy={y} r="2.2" fill="var(--art-dark)"/><path d={`M${x-1.3} ${y}h2.6`} stroke="var(--art-silver)" strokeWidth=".7"/></g>;
 const vents=(x:number,y:number,w:number,n:number)=>repeat(n,i=><path key={i} d={`M${x} ${y+i*4}h${w}`} stroke="var(--art-dark)" strokeWidth="1.6" opacity=".75"/>);
 return <svg viewBox="0 0 200 170" className={`equipment-art ${large?'art-large':''}`} aria-hidden="true">
 <defs><linearGradient id={metal} x1="0" y1="0" x2="1" y2=".7"><stop stopColor="var(--art-highlight)"/><stop offset=".45" stopColor="var(--art-metal)"/><stop offset="1" stopColor="var(--art-shadow)"/></linearGradient><linearGradient id={side}><stop stopColor="var(--art-shadow)"/><stop offset="1" stopColor="var(--art-dark)"/></linearGradient><linearGradient id={pale} x2=".7" y2="1"><stop stopColor="var(--art-white)"/><stop offset="1" stopColor="var(--art-silver)"/></linearGradient></defs>
 <ellipse cx="100" cy="151" rx={id==='mcb'?35:75} ry="8" fill="var(--art-ground)" opacity=".5"/>
 {id==='transformer'&&<g>
 <path d="M42 62 76 45 156 65 126 84Z" fill={fillPale} stroke="var(--art-shadow)"/>
 <path d="M126 84 156 65V130l-30 16Z" fill={fillSide}/><path d="M42 62 126 84v62L42 122Z" fill={fillMetal} stroke="var(--art-highlight)" strokeWidth=".6"/>
 <path d="M32 123 125 149l42-22v9l-41 23-94-26Z" fill="var(--art-dark)"/>
 {repeat(12,i=><path key={i} d={`M${45+i*6} ${75+i*1.6}v43l-4 2V${77+i*1.6}`} fill="var(--art-shadow)" stroke="var(--art-highlight)" strokeWidth="1"/>)}
 {repeat(5,i=><path key={i} d={`M${131+i*5} ${86-i*2.7}v45l-3 2V${87-i*2.7}`} fill="var(--art-shadow)" stroke="var(--art-metal)"/>)}
 {repeat(3,i=><g key={i} transform={`translate(${72+i*27} ${48+i*6})`}><path d="M-7 0 0-4l8 3v4L0 7-7 4Z" fill="var(--art-dark)"/>{repeat(4,j=><ellipse key={j} cx="0" cy={-6-j*5} rx={6-j*.7} ry="2.5" fill="var(--art-ceramic)" stroke="var(--art-ceramic-light)" strokeWidth=".7"/>)}<path d="M0-24v-7" stroke="var(--art-copper)" strokeWidth="3"/></g>)}
 <path d="M53 55v-12m-5 0h10" stroke="var(--art-shadow)" strokeWidth="3"/><rect x="92" y="109" width="24" height="12" rx="1" fill="var(--art-white)" transform="rotate(16 92 109)"/><path d="m96 113 15 4m-15-1 10 3" stroke="var(--art-shadow)" strokeWidth="1"/><circle cx="45" cy="125" r="3" fill="var(--earth)"/>
 </g>}
 {id==='generator'&&<g>
 <path d="M18 66 61 43l123 26-38 25Z" fill="var(--art-generator-top)" stroke="var(--art-highlight)" strokeWidth=".7"/>
 <path d="M146 94 184 69v57l-38 23Z" fill="var(--art-generator-side)"/><path d="M18 66 146 94v55L18 120Z" fill="var(--art-generator)" stroke="var(--art-generator-top)"/>
 <path d="m12 120 134 31 43-26v10l-43 27L12 132Z" fill="var(--art-dark)"/>
 <path d="m27 79 46 10v37l-46-11Z" fill="var(--art-generator-side)"/>{repeat(8,i=><path key={i} d={`m31 ${83+i*3.6} 38 9`} stroke="var(--art-dark)" strokeWidth="1.8"/>)}
 <path d="m78 86 59 13v43l-59-14Z" fill="none" stroke="var(--art-generator-side)"/><path d="m88 90 0 39m24-33v39" stroke="var(--art-generator-side)"/>
 <path d="m95 107 3 1v8l-3-1Z" fill="var(--art-dark)"/><path d="m119 111 16 4v13l-16-4Z" fill="var(--art-dark)"/><path d="m122 114 10 2v5l-10-2Z" fill="var(--art-screen)"/><circle cx="123" cy="125" r="1.5" fill={running?'var(--energized)':'var(--inactive)'}/>
 {repeat(8,i=><path key={i} d={`m153 ${94+i*4} 23-14`} stroke="var(--art-dark)" strokeWidth="2"/>)}
 <path d="M68 48V25h28v-6" fill="none" stroke="var(--art-dark)" strokeWidth="7"/><path d="M68 46V25h28" fill="none" stroke="var(--art-metal)" strokeWidth="3"/>
 <path d="m83 65 35 8" stroke="var(--art-dark)" strokeWidth="2"/><path d="m91 101 15 3" stroke="var(--art-white)" strokeWidth="2"/>
 {running&&<path d="M96 14c-10-8 10-8 0-15" stroke="var(--art-silver)" fill="none" className="exhaust"/>}
 </g>}
 {(id==='switchboard')&&<g>
 {repeat(3,i=><g key={i} transform={`translate(${28+i*47} ${20+i*4})`}><path d="M0 13 13 5l45 5-11 8Z" fill={fillPale}/><path d="M47 18 58 10v119l-11 9Z" fill={fillSide}/><path d="M0 13 47 18v120l-47-6Z" fill={fillMetal} stroke="var(--art-highlight)" strokeWidth=".8"/><path d="M4 19 42 23v102l-38-5Z" fill="none" stroke="var(--art-shadow)"/><path d="M4 65 42 69" stroke="var(--art-shadow)"/><rect x="11" y="32" width="20" height="11" rx="1" fill="var(--art-dark)"/><rect x="13" y="34" width="16" height="5" fill="var(--art-screen)"/><circle cx="13" cy="51" r="2" fill={led}/><circle cx="23" cy="52" r="2" fill="var(--art-amber)"/><rect x="35" y="79" width="3" height="13" rx="1" fill="var(--art-dark)"/>{vents(10,105,22,4)}<path d="m10 59 23 3" stroke="var(--art-white)" strokeWidth="2"/></g>)}
 <path d="m25 153 147 13 15-13-146-15Z" fill="var(--art-dark)"/>
 </g>}
 {(id==='distribution'||id==='ats')&&<g>
 <path d="M45 36 62 26l98 12-16 12Z" fill={fillPale}/><path d="m144 50 16-12v107l-16 12Z" fill={fillSide}/><path d="M45 36 144 50v107L45 141Z" fill={fillMetal} stroke="var(--art-highlight)"/>
 <path d="M51 45 135 57v89l-84-14Z" fill="var(--art-metal)" stroke="var(--art-shadow)"/>
 {id==='distribution'?<><path d="m61 65 66 9v43l-66-10Z" fill="var(--art-dark)"/>{repeat(6,i=><g key={i} transform={`translate(${66+i*10} ${72+i*1.4})`}><rect width="8" height="27" fill={fillPale}/><rect x="2" y="9" width="5" height="10" fill="var(--art-dark)"/><path d="M2 4h4" stroke="var(--art-shadow)"/></g>)}<path d="m67 121 44 7m-44-3 33 5" stroke="var(--art-white)" strokeWidth="2"/></>:<><path d="m62 66 57 8v33l-57-9Z" fill="var(--art-dark)"/><path d="m68 73 44 6v14l-44-6Z" fill="var(--art-screen)"/><circle cx="75" cy="102" r="3" fill={led}/><circle cx="99" cy="106" r="3" fill="var(--art-amber)"/><path d="m67 119 43 6" stroke="var(--art-white)" strokeWidth="2"/></>}
 <path d="M129 105v13" stroke="var(--art-dark)" strokeWidth="3"/>{screw(52,50)}{screw(134,62)}
 </g>}
 {(id==='ups'||id==='essential')&&<g>
 <path d="M55 31 79 17l74 13-23 15Z" fill={fillPale}/><path d="m130 45 23-15v112l-23 15Z" fill={fillSide}/><path d="m55 31 75 14v112l-75-14Z" fill={fillMetal} stroke="var(--art-highlight)"/>
 <path d="m61 38 62 12v97l-62-12Z" fill="none" stroke="var(--art-shadow)"/>
 <path d="m73 55 38 7v24l-38-7Z" fill="var(--art-dark)"/><path d="m78 59 27 5v12l-27-5Z" fill="var(--art-screen)"/><path d="m81 64 10 2m-10 2 17 3" stroke="var(--primary)" strokeWidth="1"/>
 <circle cx="81" cy="85" r="2.8" fill={led}/><circle cx="94" cy="88" r="2" fill="var(--art-dark)"/><path d="m63 94 59 11" stroke="var(--art-shadow)"/>{vents(73,110,37,7)}<path d="M117 77v15" stroke="var(--art-dark)" strokeWidth="3"/>
 {id==='ups'&&<g><path d="m28 110 26 5v38l-26-5Z" fill="var(--art-shadow)"/><path d="m28 110 11-8 16 3v10Z" fill={fillMetal}/>{vents(32,124,16,5)}</g>}
 </g>}
 {(id==='mcb'||id==='mccb')&&<g>
 {id==='mcb'?<><path d="M68 23 88 13l45 10-17 11Z" fill={fillPale}/><path d="m116 34 17-11v114l-17 17Z" fill="var(--art-shadow)"/><path d="M68 23 116 34v120l-48-12Z" fill={fillPale} stroke="var(--art-silver)"/>
 <path d="m72 29 39 9v20l-39-9Zm0 87 39 9v23l-39-10Z" fill="var(--art-silver)"/>{screw(90,43)}{screw(90,132)}<path d="m77 65 27 6v31l-27-6Z" fill="var(--art-dark)"/><path d="m78 70 25 6v11l-25-6Z" fill="var(--art-breaker)"/>
 <text x="78" y="60" fontSize="7" fill="var(--art-dark)" transform="rotate(13 78 60)">C16</text><text x="76" y="108" fontSize="5" fill="var(--art-dark)" transform="rotate(13 76 108)">I ON / O OFF</text><path d="m77 113 26 6m-26-3 17 4" stroke="var(--art-shadow)" strokeWidth="1"/><path d="m60 138 17 4 5 13 38 8v-6" fill="none" stroke="var(--art-metal)" strokeWidth="3"/>
 </>:<><path d="M47 30 69 19l87 16-22 15Z" fill="var(--art-shadow)"/><path d="m134 50 22-15v99l-22 20Z" fill="var(--art-dark)"/><path d="M47 30 134 50v104l-87-21Z" fill="var(--art-breaker)" stroke="var(--art-shadow)"/>{repeat(3,i=><g key={i}><path d={`m${56+i*25} ${22+i*5} 12 3v18l-12-3Z`} fill="var(--art-silver)"/>{screw(62+i*25,32+i*5)}<path d={`m${56+i*25} ${124+i*5} 12 3v18l-12-3Z`} fill="var(--art-silver)"/>{screw(62+i*25,134+i*5)}</g>)}<path d="m61 58 54 12v49l-54-12Z" fill="var(--art-dark)"/><path d="m82 73 17 4v29l-17-4Z" fill="var(--art-silver)"/><path d="m79 81 25 6v13l-25-6Z" fill="var(--art-breaker)"/><path d="m67 61 20 5" stroke="var(--art-white)" strokeWidth="2"/><path d="m64 113 54 12v10l-54-12Z" fill="var(--art-metal)"/>{repeat(3,i=><circle key={i} cx={73+i*15} cy={122+i*3} r="2" fill="var(--art-amber)"/>)}</>}
 </g>}
 {id==='utility'&&<g stroke="var(--art-metal)" strokeWidth="3" fill="none"><path d="M78 24 60 148m18-124 22 124M66 60h23M64 85h29M61 114h36M60 148 91 85 66 60 83 31M100 148 64 85l25-25-12-27M45 48h66M49 29h52"/>{repeat(3,i=><g key={i}><path d={`M${49+i*26} 45V30`} stroke="var(--art-ceramic-light)" strokeWidth="5"/><path d={`M${49+i*26} 26Q${95+i*20} 5 152 ${30+i*15}`} stroke="var(--art-dark)" strokeWidth="2"/></g>)}<path d="M53 149h56" strokeWidth="5"/></g>}
 {id==='lighting'&&<g><path d="m25 79 20-20 131 17-22 23Z" fill={fillMetal}/><path d="m25 79 129 20v13L25 92Z" fill="var(--art-shadow)"/><path d="m34 83 110 17v8L34 91Z" fill={powered?'var(--light-glow)':'var(--art-silver)'} className={powered?'lit-fixture':''}/><path d="m54 65 0-20m86 31V54" stroke="var(--art-metal)" strokeWidth="3"/>{repeat(9,i=><path key={i} d={`M${47+i*12} ${85+i*1.8}v6`} stroke="var(--art-white)" opacity=".35"/>)}</g>}
 {id==='fan'&&<g><path d="m43 30 20-9 107 20-18 12Z" fill={fillPale}/><path d="m152 53 18-12v98l-18 16Z" fill={fillSide}/><path d="m43 30 109 23v102L43 131Z" fill={fillMetal} stroke="var(--art-highlight)"/><circle cx="99" cy="91" r="42" fill="var(--art-dark)"/><g className={powered?'fan-rotation':''} transform-origin="99 91">{repeat(6,i=><path key={i} d="M99 91c-10-28 0-40 13-35 15 6-2 24-13 35" fill="var(--art-silver)" transform={`rotate(${i*60} 99 91)`}/>)}<circle cx="99" cy="91" r="9" fill="var(--art-metal)"/></g>{repeat(5,i=><circle key={i} cx="99" cy="91" r={10+i*8} fill="none" stroke="var(--art-shadow)" strokeWidth="1.2"/>)}<path d="M57 91h84M99 49v84m-29-71 58 58m-58 0 58-58" stroke="var(--art-shadow)" strokeWidth="1.5"/>{screw(50,39)}{screw(145,59)}{screw(50,124)}{screw(145,146)}</g>}
 {id==='cable'&&<g><path d="M25 126c10-72 62-81 111-37" stroke="var(--art-dark)" strokeWidth="38" fill="none"/><path d="M25 124c11-67 59-76 109-36" stroke="var(--art-shadow)" strokeWidth="28" fill="none"/><ellipse cx="137" cy="92" rx="23" ry="29" fill="var(--art-silver)" transform="rotate(-35 137 92)"/><ellipse cx="137" cy="92" rx="18" ry="24" fill="var(--art-dark)" transform="rotate(-35 137 92)"/>{([[128,85],[143,85],[139,103],[122,103]] as const).map(([x,y],i)=><g key={i}><circle cx={x} cy={y} r="7" fill={['var(--art-ceramic)','var(--art-metal)','var(--art-breaker)','var(--earth)'][i]}/><circle cx={x} cy={y} r="3.5" fill="var(--art-copper)"/>{screw(x,y)}</g>)}</g>}
 {id==='earth'&&<g><path d="M38 65h76v48H38Z" fill={fillMetal}/><path d="M52 102c16 30 58 30 69 3s31-5 31 24" fill="none" stroke="var(--earth)" strokeWidth="7"/><path d="M52 102c16 30 58 30 69 3s31-5 31 24" fill="none" stroke="var(--art-amber)" strokeWidth="3" strokeDasharray="7 9"/><circle cx="52" cy="102" r="6" fill="var(--art-copper)"/>{screw(52,102)}<path d="M152 130v14m-18 0h36m-30 6h24m-18 6h12" stroke="var(--earth)" strokeWidth="3"/><path d="M56 77v9m-8 0h16m-13 4h10m-7 4h4" stroke="var(--art-dark)" strokeWidth="2"/></g>}
 </svg>;
}
