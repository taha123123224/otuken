// ================= WORLD v4 (9.6.0): a bigger map with a full outer ring of new regions and new creatures =================
// Ay Ormanı (south, Sv. 60–74) · Kızıl Kanyon (west, Sv. 64–78) · Kara Yayla (north-west, Sv. 70–82)
// Creatures: Quaternius Cute Monsters (CC0), loaded with the animal library and driven by the same animation code.
Object.assign(MD,{
  aymantar:{n:'Zehirli Mantar Cini',lvl:61,kind:'beast',mon:'Mushroom',mh:1.3,col:'#8a3a5a',col2:'#e8d0c0',size:16,spd:92,aggro:1,mat:'m_soul'},
  ayhayalet:{n:'Ay Hayaleti',lvl:65,kind:'beast',mon:'Ghost',mh:1.7,col:'#9ab8d8',col2:'#e8f4ff',size:17,spd:104,aggro:1,mat:'m_soul'},
  kadimagac:{n:'Kadim Ağaç',lvl:69,kind:'beast',mon:'Tree',mh:2.7,col:'#4a3a24',col2:'#3a6a30',size:22,spd:72,aggro:1,mat:'m_claw'},
  tepegoz:{n:'Tepegöz',lvl:75,kind:'beast',mon:'Cyclops',mh:2.5,col:'#7a8a5a',col2:'#c8b890',size:34,spd:90,boss:1,aggro:1,mat:'m_soul'},
  kanyonyengec:{n:'Kanyon Yengeci',lvl:65,kind:'beast',mon:'Crab',mh:1.1,col:'#c0502a',col2:'#f0b070',size:17,spd:96,aggro:1,mat:'m_claw'},
  dikenkaktus:{n:'Dikenli Kaktüs Cini',lvl:69,kind:'beast',mon:'Cactus',mh:1.7,col:'#3a7a3a',col2:'#e0d080',size:18,spd:86,aggro:1,mat:'m_ice'},
  atesiblis:{n:'Ateş İblisi',lvl:73,kind:'beast',mon:'Demon',mh:1.9,col:'#b2382c',col2:'#ffb060',size:19,spd:106,aggro:1,mat:'m_erlik'},
  altinejder:{n:'Altın Ejder',lvl:79,kind:'beast',mon:'YellowDragon',mh:2.6,fly:1,col:'#e0a83a',col2:'#fff0b0',size:40,spd:104,boss:1,aggro:1,mat:'m_erlik'},
  kemikcin:{n:'Kemik Cini',lvl:71,kind:'beast',mon:'Skull',mh:1.5,col:'#d8d0c0',col2:'#ffffff',size:16,spd:100,aggro:1,mat:'m_bone'},
  vampiryarasa:{n:'Vampir Yarasa',lvl:75,kind:'beast',mon:'Bat',mh:1.4,fly:1,col:'#3a2a3a',col2:'#9a4a6a',size:16,spd:118,aggro:1,mat:'m_soul'},
  zehiriblis:{n:'Zehir İblisi',lvl:78,kind:'beast',mon:'GreenDemon',mh:1.9,col:'#4a8a3a',col2:'#c0f070',size:19,spd:106,aggro:1,mat:'m_erlik'},
  karasu:{n:'Kara Su İyesi',lvl:83,kind:'beast',mon:'Cthulhu',mh:2.5,fly:1,col:'#3a5a6a',col2:'#9ae0d0',size:38,spd:98,boss:1,aggro:1,mat:'m_erlik'}});
Object.assign(BOSS_AT,{tepegoz:[VCX+4,VCY+138],altinejder:[VCX-138,VCY+8],karasu:[VCX-78,VCY-118]});
METINS[11]=[{n:'Ay Metini',lvl:63},{n:'Gölge Metini',lvl:69}];METINS[12]=[{n:'Kum Metini',lvl:67},{n:'Alev Metini',lvl:74}];METINS[13]=[{n:'Kemik Metini',lvl:72},{n:'Erlik Metini',lvl:80}];
METIN_COL[11]='#7fb8ff';METIN_COL[12]='#ff8a3a';METIN_COL[13]='#c07aff';
ZONE_N[11]='Ay Ormanı';ZONE_LV[11]='Sv. 60–75';ZONE_N[12]='Kızıl Kanyon';ZONE_LV[12]='Sv. 64–79';ZONE_N[13]='Kara Yayla';ZONE_LV[13]='Sv. 70–83';
if(typeof ORE_Z!=='undefined'){ORE_Z[11]=['m_jade','Yeşim Damarı',62];ORE_Z[12]=['m_goldore','Altın Damarı',66];ORE_Z[13]=['m_silver','Gümüş Damarı',70];}
{const tf=typeFor;typeFor=function(z,d){if(z===11)return d<118?'aymantar':d<136?'ayhayalet':'kadimagac';if(z===12)return d<118?'kanyonyengec':d<136?'dikenkaktus':'atesiblis';if(z===13)return d<118?'kemikcin':d<136?'vampiryarasa':'zehiriblis';return tf(z,d);};}
{const wt=waveType;waveType=function(m){const z=m.zone,l=m.lvl;if(z===11)return l>66?'ayhayalet':'aymantar';if(z===12)return l>70?'atesiblis':'kanyonyengec';if(z===13)return l>75?'zehiriblis':'kemikcin';return wt(m);};}
QUESTS.push({n:'Ay Ormanı',lvl:60,t:'aymantar',c:35,txt:'Güneyde, ay ışığının hiç sönmediği ormanda zehirli mantar cinleri yolcuları uyutuyor. 35 Zehirli Mantar Cini yen.',r:{exp:15000000,gold:900000,items:[['e_rare',2],['b_soul',2]]}},
  {n:'Ay Hayaletleri',lvl:64,t:'ayhayalet',c:35,txt:'Ay Ormanı\'nın derinliklerinde kaybolmuş ruhlar dolaşıyor. 35 Ay Hayaleti yen.',r:{exp:21000000,gold:1100000,items:[['WEAPON',60],['e_add',3]]}},
  {n:'Tepegöz',lvl:70,t:'tepegoz',c:1,txt:'Dede Korkut\'un anlattığı tek gözlü dev Tepegöz, Ay Ormanı\'nın güney ucunda uyandı. Onu yen.',r:{exp:40000000,gold:2500000,items:[['ARMOR',55],['e_rare',3]]}},
  {n:'Kızıl Kanyon',lvl:66,t:'dikenkaktus',c:35,txt:'Batıdaki kızıl kanyonda dikenli kaktüs cinleri kervan yolunu kesiyor. 35 Dikenli Kaktüs Cini yen.',r:{exp:26000000,gold:1400000,items:[['x_dg_atk',4],['b_skill',2]]}},
  {n:'Altın Ejder',lvl:74,t:'altinejder',c:1,txt:'Kanyonun batı ucunda altın pullu bir ejder hazinelerini koruyor. Onu yen.',r:{exp:60000000,gold:4000000,items:[['WEAPON',60],['ARMOR',55]]}},
  {n:'Kara Yayla',lvl:72,t:'zehiriblis',c:40,txt:'Kuzeybatıdaki Kara Yayla\'da zehir iblisleri Erlik\'in kapısını açmaya çalışıyor. 40 Zehir İblisi yen.',r:{exp:52000000,gold:3000000,items:[['e_rare',4],['b_soul',3]]}},
  {n:'Kara Su İyesi',lvl:78,t:'karasu',c:1,txt:'Kara Yayla\'nın kalbindeki kara gölün iyesi uyandı. Ötüken\'in en eski düşmanını yen.',r:{exp:90000000,gold:6000000,items:[['WEAPON',60],['ARMOR',55],['e_rare',5]]}});
// teleports into the new regions land on the nearest open tile
function mpOpen(tx,ty){for(let r=0;r<14;r++)for(let k=0;k<16;k++){const a=k*TAU/16,x=Math.round(tx+Math.cos(a)*r),y=Math.round(ty+Math.sin(a)*r);if(x>2&&y>2&&x<MW-2&&y<MH-2&&!solid[y*MW+x]&&ground[y*MW+x]!==3)return [(x+.5)*T,(y+.5)*T];}return [(tx+.5)*T,(ty+.5)*T];}
TELE_DEST.push({id:'moon',n:'Ay Ormanı',lv:58,cost:16000,at:()=>mpOpen(VCX,VCY+112)},{id:'canyon',n:'Kızıl Kanyon',lv:62,cost:18000,at:()=>mpOpen(VCX-112,VCY+4)},{id:'highland',n:'Kara Yayla',lv:68,cost:22000,at:()=>mpOpen(VCX-66,VCY-90)});
{const db=drawBigMap;drawBigMap=function(){db();try{const c=$('#bigcv'),g=c.getContext('2d'),k=c.width/MW;const lab=(t,x,y,col,sz=12)=>{g.font=`${sz}px "Cinzel","Marcellus SC",serif`;g.textAlign='center';g.lineWidth=3;g.strokeStyle='#000';g.strokeText(t,x,y);g.fillStyle=col;g.fillText(t,x,y);};
  lab('Ay Ormanı · Sv. 60–75',VCX*k,(VCY+128)*k,'#9fd0ff');lab('Kızıl Kanyon · Sv. 64–79',(VCX-126)*k,(VCY+20)*k,'#ffa070');lab('Kara Yayla · Sv. 70–83',(VCX-84)*k,(VCY-104)*k,'#d0a8ff');}catch(e){}};}
// creature models: Quaternius Cute Monsters ride on the animal builder (same mixer, one-shots and LOD)
{const am=aniModelFor;aniModelFor=function(d){if(d&&d.mon&&ANI.src['M_'+d.mon])return 'M_'+d.mon;if(d&&d.mon)return null;return am(d);};}
const _MMC=new Map();
{const amt=aniMat;aniMat=function(src,k,col,which){if(!String(k).startsWith('M_'))return amt(src,k,col,which);const key=k+'|'+src.name;let m=_MMC.get(key);if(m)return m;
  m=new THREE.MeshStandardMaterial({map:src.map||null,color:src.color?src.color.clone():0xffffff,roughness:.72,metalness:0,envMap:ENVMAP||null,envMapIntensity:.55});_MMC.set(key,m);return m;};}
{const ba=buildAnimal;buildAnimal=function(k,d,opt){if(!String(k).startsWith('M_'))return ba(k,d,opt);const bx=ANI.box[k];if(!bx)return null;const sz=bx.getSize(new THREE.Vector3());
  const S=d?d.size/16:1,len=Math.max(sz.x,sz.z);ANI_LEN[k]=(d&&d.mh||1.5)*len/Math.max(.01,sz.y);const R=ba(k,d,opt);if(!R)return R;R.inner.rotation.y=Math.PI/2;R.inner.traverse(o=>{if(o.isMesh&&o.geometry&&!o.geometry.attributes.normal)o.geometry.computeVertexNormals();});void S;
  const C=ANI.clips[k]||{};const fl=C.Flying;if(fl){for(const key of ['idle','walk']){if(R.act[key])continue;const a=R.mixer.clipAction(fl);a.play();a.setEffectiveWeight(key==='idle'?1:0);R.act[key]=a;}}
  R.clips.atk=C.Bite_Front||R.clips.atk;R.clips.hit=C.HitRecieve||R.clips.hit;R.clips.die=C.Death||R.clips.die;return R;};}
// atmosphere of the new regions: drifting motes (fireflies in the moon forest, embers in the canyon, ash on the highland)
const MOTES={pts:null,u:{uT:{value:0},uC:{value:new THREE.Vector3()},uCol:{value:new THREE.Color('#9fe0ff')},uA:{value:0}}};
function motesInit(){if(MOTES.pts)return;const N=420,P0=new Float32Array(N*3),Rr=new Float32Array(N);for(let i=0;i<N;i++){P0[i*3]=R()*36;P0[i*3+1]=R()*6;P0[i*3+2]=R()*36;Rr[i]=R();}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P0,3));g.setAttribute('aR',new THREE.BufferAttribute(Rr,1));
  const m=new THREE.ShaderMaterial({uniforms:MOTES.u,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
    vertexShader:'attribute float aR;uniform float uT;uniform vec3 uC;varying float vA;void main(){vec3 p=position;p.x+=sin(uT*.4+aR*30.)*1.2;p.z+=cos(uT*.33+aR*17.)*1.2;p.y+=sin(uT*.6+aR*9.)*.5;'+
      'p.xz=mod(p.xz-uC.xz+18.,36.)+uC.xz-18.;p.y+=uC.y-1.5;vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=min(9.,(2.+aR*3.)*70./max(1.,-mv.z));vA=(.5+.5*sin(uT*2.+aR*40.))*smoothstep(2.,6.,-mv.z);gl_Position=projectionMatrix*mv;}',
    fragmentShader:'uniform vec3 uCol;uniform float uA;varying float vA;void main(){float d=length(gl_PointCoord-.5);float a=smoothstep(.5,0.,d)*vA*uA;if(a<.01)discard;gl_FragColor=vec4(uCol*a*1.6,a);}'});
  MOTES.pts=new THREE.Points(g,m);MOTES.pts.frustumCulled=false;MOTES.pts.renderOrder=9;SC.add(MOTES.pts);}
{const us=updSkfx;updSkfx=function(dt){us(dt);try{if(!P||state!=='play')return;motesInit();const z=zoneW(P.x,P.y);const col=z===11?'#9fe0ff':z===12?'#ffa040':z===13?'#c8a0ff':null;const u=MOTES.u;u.uT.value+=dt;
  u.uA.value+=((col?1:0)-u.uA.value)*Math.min(1,dt*1.5);if(col)u.uCol.value.lerp(new THREE.Color(col),Math.min(1,dt*2));u.uC.value.set(P.x*U,hW(P.x,P.y),P.y*U);MOTES.pts.visible=u.uA.value>.01;}catch(e){}};}
