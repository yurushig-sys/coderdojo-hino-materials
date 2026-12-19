/* Scratch 作品チェッカー（CoderDojo日野 komatta-gas の checker.html と同じ判定ロジック） */
(function(){
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const T={event_whenflagclicked:'緑の旗が押されたとき',event_whenkeypressed:'{KEY_OPTION} キーが押されたとき',event_whenthisspriteclicked:'このスプライトが押されたとき',event_whenstageclicked:'ステージが押されたとき',event_whenbroadcastreceived:'{BROADCAST_OPTION} を受け取ったとき',event_whenbackdropswitchesto:'背景が {BACKDROP} になったとき',event_whengreaterthan:'{WHENGREATERTHANMENU} > {VALUE} のとき',event_broadcast:'{BROADCAST_INPUT} を送る',event_broadcastandwait:'{BROADCAST_INPUT} を送って待つ',
control_wait:'{DURATION} 秒待つ',control_repeat:'{TIMES} 回繰り返す',control_forever:'ずっと',control_if:'もし {CONDITION} なら',control_if_else:'もし {CONDITION} なら',control_wait_until:'{CONDITION} まで待つ',control_repeat_until:'{CONDITION} まで繰り返す',control_stop:'{STOP_OPTION} を止める',control_start_as_clone:'クローンされたとき',control_create_clone_of:'{CLONE_OPTION} のクローンを作る',control_delete_this_clone:'このクローンを削除する',
motion_movesteps:'{STEPS} 歩動かす',motion_turnright:'右に {DEGREES} 度回す',motion_turnleft:'左に {DEGREES} 度回す',motion_goto:'{TO} へ行く',motion_gotoxy:'x座標を {X}、y座標を {Y} にする',motion_glideto:'{SECS} 秒で {TO} へ行く',motion_glidesecstoxy:'{SECS} 秒でx座標を {X} に、y座標を {Y} に変える',motion_pointindirection:'{DIRECTION} 度に向ける',motion_pointtowards:'{TOWARDS} へ向ける',motion_changexby:'x座標を {DX} ずつ変える',motion_setx:'x座標を {X} にする',motion_changeyby:'y座標を {DY} ずつ変える',motion_sety:'y座標を {Y} にする',motion_ifonedgebounce:'もし端に着いたら、跳ね返る',motion_setrotationstyle:'回転方法を {STYLE} にする',motion_xposition:'x座標',motion_yposition:'y座標',motion_direction:'向き',
looks_sayforsecs:'{MESSAGE} と {SECS} 秒言う',looks_say:'{MESSAGE} と言う',looks_thinkforsecs:'{MESSAGE} と {SECS} 秒考える',looks_think:'{MESSAGE} と考える',looks_switchcostumeto:'コスチュームを {COSTUME} にする',looks_nextcostume:'次のコスチュームにする',looks_switchbackdropto:'背景を {BACKDROP} にする',looks_nextbackdrop:'次の背景にする',looks_changesizeby:'大きさを {CHANGE} ずつ変える',looks_setsizeto:'大きさを {SIZE} %にする',looks_changeeffectby:'{EFFECT} の効果を {CHANGE} ずつ変える',looks_seteffectto:'{EFFECT} の効果を {VALUE} にする',looks_cleargraphiceffects:'画像効果をなくす',looks_show:'表示する',looks_hide:'隠す',looks_gotofrontback:'{FRONT_BACK} へ移動する',looks_goforwardbackward:'{NUM} 層 {FORWARD_BACKWARD}',looks_costumenumbername:'コスチュームの {NUMBER_NAME}',looks_size:'大きさ',
sound_playuntildone:'終わるまで {SOUND_MENU} の音を鳴らす',sound_play:'{SOUND_MENU} の音を鳴らす',sound_stopallsounds:'すべての音を止める',sound_changevolumeby:'音量を {VOLUME} ずつ変える',sound_setvolumeto:'音量を {VOLUME} %にする',
sensing_touchingobject:'{TOUCHINGOBJECTMENU} に触れた',sensing_touchingcolor:'{COLOR} 色に触れた',sensing_coloristouchingcolor:'{COLOR} 色が {COLOR2} 色に触れた',sensing_distanceto:'{DISTANCETOMENU} までの距離',sensing_askandwait:'{QUESTION} と聞いて待つ',sensing_answer:'答え',sensing_keypressed:'{KEY_OPTION} キーが押された',sensing_mousedown:'マウスが押された',sensing_mousex:'マウスのx座標',sensing_mousey:'マウスのy座標',sensing_timer:'タイマー',sensing_resettimer:'タイマーをリセット',sensing_of:'{OBJECT} の {PROPERTY}',
operator_add:'{NUM1} + {NUM2}',operator_subtract:'{NUM1} - {NUM2}',operator_multiply:'{NUM1} * {NUM2}',operator_divide:'{NUM1} / {NUM2}',operator_random:'{FROM} から {TO} までの乱数',operator_gt:'{OPERAND1} > {OPERAND2}',operator_lt:'{OPERAND1} < {OPERAND2}',operator_equals:'{OPERAND1} = {OPERAND2}',operator_and:'{OPERAND1} かつ {OPERAND2}',operator_or:'{OPERAND1} または {OPERAND2}',operator_not:'{OPERAND} ではない',operator_join:'{STRING1} と {STRING2}',operator_mod:'{NUM1} を {NUM2} で割った余り',operator_round:'{NUM} を四捨五入',operator_contains:'{STRING1} に {STRING2} が含まれる',
data_setvariableto:'{VARIABLE} を {VALUE} にする',data_changevariableby:'{VARIABLE} を {VALUE} ずつ変える',data_showvariable:'変数 {VARIABLE} を表示する',data_hidevariable:'変数 {VARIABLE} を隠す',data_addtolist:'{ITEM} を {LIST} に追加する',data_deletealloflist:'{LIST} のすべてを削除する',data_deleteoflist:'{INDEX} 番目を {LIST} から削除する',data_itemoflist:'{LIST} の {INDEX} 番目',data_lengthoflist:'{LIST} の長さ',data_listcontainsitem:'{LIST} に {ITEM} が含まれる',
pen_clear:'全部消す',pen_stamp:'スタンプ',pen_penDown:'ペンを下ろす',pen_penUp:'ペンを上げる',pen_setPenColorToColor:'ペンの色を {COLOR} にする',pen_setPenSizeTo:'ペンの太さを {SIZE} にする'};
const words=s=>new Set(s.split(' '));
const C=words('control_repeat control_forever control_if control_if_else control_repeat_until');
const B=words('control_wait_until sensing_touchingobject sensing_touchingcolor sensing_coloristouchingcolor sensing_keypressed sensing_mousedown operator_gt operator_lt operator_equals operator_and operator_or operator_not operator_contains data_listcontainsitem argument_reporter_boolean');
const R=words('motion_xposition motion_yposition motion_direction looks_costumenumbername looks_backdropnumbername looks_size sound_volume sensing_distanceto sensing_answer sensing_mousex sensing_mousey sensing_loudness sensing_timer sensing_of sensing_current sensing_dayssince2000 sensing_username operator_add operator_subtract operator_multiply operator_divide operator_random operator_join operator_letter_of operator_length operator_mod operator_round operator_mathop data_itemoflist data_itemnumoflist data_lengthoflist argument_reporter_string_number');
const SENSE=words('sensing_touchingobject sensing_touchingcolor sensing_coloristouchingcolor sensing_keypressed sensing_mousedown');
const LOOP=words('control_forever control_repeat control_repeat_until');
const ANIM=words('looks_nextcostume looks_switchcostumeto motion_changexby motion_changeyby motion_movesteps motion_turnright motion_turnleft looks_changesizeby looks_changeeffectby');
const WAIT=words('control_wait control_wait_until motion_glideto motion_glidesecstoxy looks_sayforsecs looks_thinkforsecs sound_playuntildone event_broadcastandwait sensing_askandwait');
const V={_myself_:'自分自身',_random_:'どこかの場所',_mouse_:'マウスのポインター',_edge_:'端',_stage_:'ステージ',space:'スペース','up arrow':'上向き矢印','down arrow':'下向き矢印','left arrow':'左向き矢印','right arrow':'右向き矢印',any:'どれか',all:'すべて','this script':'このスクリプト','other scripts in sprite':'スプライトの他のスクリプト',front:'最前面',back:'最背面',forward:'手前に出す',backward:'奥に下げる',number:'番号',name:'名前',COLOR:'色',GHOST:'幽霊',BRIGHTNESS:'明るさ',WHIRL:'渦巻き',PIXELATE:'ピクセル化',MOSAIC:'モザイク',FISHEYE:'魚眼レンズ',LOUDNESS:'音量',TIMER:'タイマー','left-right':'左右のみ',"don't rotate":'回転しない','all around':'自由に回転'};
const HAT=op=>op==='control_start_as_clone'||op==='procedures_definition'||/^event_when|_when/.test(op);
const MENUSPRITE=words('sensing_touchingobjectmenu sensing_distancetomenu motion_goto_menu motion_glideto_menu motion_pointtowards_menu control_create_clone_of_menu sensing_of_object_menu');
const cat=op=>{const p=op.split('_')[0];if(p==='data')return /list/.test(op)?'list':'data';if(p==='procedures'||p==='argument')return 'my';return ['motion','looks','sound','event','control','sensing','operator','pen'].includes(p)?p:'ext'};
const inpId=(b,n)=>{const i=b.inputs&&b.inputs[n];return i&&typeof i[1]==='string'?i[1]:null};
const isBlk=b=>b&&!Array.isArray(b);
const DASH=/[ー―‐‑‒–—−─━一﹣⁃˗]/g;
const fixNum=s=>String(s).normalize('NFKC').replace(DASH,'-').replace(/\s+/g,'');
const numLike=s=>/^[-+]?(\d+\.?\d*|\.\d+)$/.test(s);
const badNum=x=>x!=null&&String(x).trim()!==''&&isNaN(Number(x));
const zenNum=(ty,x)=>(ty>=4&&ty<=8)?badNum(x):(ty===10&&typeof x==='string'&&/[^\x00-\x7f]/.test(x)&&numLike(fixNum(x)));
const CH={'ー':'のばし棒','ｰ':'半角のばし棒','一':'漢数字の「一」','─':'罫線','━':'罫線','−':'全角マイナス','－':'全角ハイフン','―':'ダッシュ','–':'ダッシュ','—':'ダッシュ','‒':'ダッシュ','‐':'全角ハイフン','＋':'全角プラス','．':'全角ピリオド','　':'全角スペース'};
const why=x=>{const c=[...new Set([...String(x)].filter(ch=>CH[ch]||/[０-９]/.test(ch)))];const z=c.filter(ch=>/[０-９]/.test(ch)).length?['全角数字']:[];return z.concat(c.filter(ch=>CH[ch]).map(ch=>'「'+ch+'」は'+CH[ch])).join('、')};

let FL={};
const chip=(x,k)=>'<span class="chip '+k+'">'+esc(x)+'</span>';
function val(t,v){
  if(v==null)return chip('','empty');
  if(typeof v==='string'){const c=t.blocks[v];if(!isBlk(c))return chip('','empty');
    if(c.shadow){const fk=Object.keys(c.fields||{})[0];const fv=fk?c.fields[fk][0]:'';return /^math_/.test(c.opcode)&&zenNum(4,fv)?chip(fv,'lit zen'):chip(V[fv]??fv,'menu')}
    return '<span class="rep k-'+cat(c.opcode)+(B.has(c.opcode)?' bool':'')+flag(t,v)+'>'+label(t,v)+'</span>'}
  if(Array.isArray(v)){const[ty,x]=v;if(ty===12)return '<span class="rep k-data">'+esc(x)+'</span>';if(ty===13)return '<span class="rep k-list">'+esc(x)+'</span>';if(ty===11)return chip(x,'menu');if(ty===9&&/^#[0-9a-f]{6}$/i.test(x))return '<span class="chip color" style="background:'+x+'"></span>';return chip(x,zenNum(ty,x)?'lit zen':'lit')}
  return chip('','empty')}
function inVal(t,b,n){const i=b.inputs&&b.inputs[n];if(i)return val(t,i[1]);const f=b.fields&&b.fields[n];if(f){const fv=f[0];return chip(V[fv]??fv,'menu')}return chip('','empty')}
function proc(t,code,b,ids){const parts=String(code).split(/%[snb]/);return parts.map((p,i)=>esc(p)+(i<parts.length-1?(ids?val(t,((b.inputs||{})[ids[i]]||[])[1]):chip('引数','menu')):'')).join('')}
function label(t,id){
  const b=t.blocks[id],op=b.opcode;
  if(op==='procedures_call'){let ids=[];try{ids=JSON.parse(b.mutation.argumentids)}catch(e){}return proc(t,b.mutation&&b.mutation.proccode,b,ids)}
  if(op==='procedures_definition'){const p=t.blocks[inpId(b,'custom_block')];return 'ブロック定義 '+(p&&p.mutation?proc(t,p.mutation.proccode):'')}
  if(op.startsWith('argument_reporter'))return esc(b.fields&&b.fields.VALUE&&b.fields.VALUE[0]);
  if(op==='data_variable'||op==='data_listcontents'){const f=(b.fields.VARIABLE||b.fields.LIST||[''])[0];return esc(f)}
  const tp=T[op];
  if(tp)return tp.split(/(\{[A-Z_0-9]+\})/).map(s=>/^\{.*\}$/.test(s)?inVal(t,b,s.slice(1,-1)):esc(s)).join('');
  const extra=[...Object.keys(b.inputs||{}),...Object.keys(b.fields||{})].filter(k=>!/^SUBSTACK/.test(k)).map(k=>inVal(t,b,k)).join('');
  return esc(op.replace(/^[a-zA-Z0-9]+_/,''))+' '+extra}
function flag(t,id){const f=FL[t._i+':'+id];return f?' fl fl-'+f.sev+'" data-n="'+f.n+'" id="k'+t._i+'-'+esc(id)+'"':'"'}
function stack(t,id){let h='';while(id){const b=t.blocks[id];if(!isBlk(b))break;h+=block(t,id);id=b.next}return h}
function block(t,id){
  const b=t.blocks[id],op=b.opcode;let h='<div class="b k-'+cat(op)+(HAT(op)?' hat':'')+(C.has(op)?' c':'')+(FL[t._i+':'+id]?'':'"')+(FL[t._i+':'+id]?flag(t,id):'')+'><div class="lab">'+label(t,id)+'</div>';
  if(C.has(op)){h+='<div class="sub">'+(stack(t,inpId(b,'SUBSTACK'))||'<div class="hole">(中身が空)</div>')+'</div>';
    if(op==='control_if_else')h+='<div class="lab mid">でなければ</div><div class="sub">'+(stack(t,inpId(b,'SUBSTACK2'))||'<div class="hole">(中身が空)</div>')+'</div>';h+='<div class="foot"></div>'}
  return h+'</div>'}

function lev(a,b){a=[...a];b=[...b];const d=Array.from({length:a.length+1},(_,i)=>[i]);for(let j=1;j<=b.length;j++)d[0][j]=j;for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return d[a.length][b.length]}
const norm=s=>String(s).normalize('NFKC').replace(/\s+/g,'').toLowerCase();
const near=(a,b)=>norm(a)===norm(b)||lev(norm(a),norm(b))<=Math.max(1,Math.floor(Math.min([...a].length,[...b].length)/4));

function analyze(proj){
  const tg=proj.targets,F=[],add=(sev,title,ti,detail,hint,refs)=>F.push({sev,title,sprite:ti==null?'':tg[ti].isStage?'ステージ':tg[ti].name,detail,hint,refs:refs||[]});
  tg.forEach((t,i)=>{t._i=i;t.blocks=t.blocks||{}});
  // ペンで描くスプライトは、隠したまま速く動かすのがふつうなので「隠れている」「速すぎ」は出さない
  const pen=t=>Object.values(t.blocks).some(b=>isBlk(b)&&(b.opcode==="pen_penDown"||b.opcode==="pen_stamp"));
  const names=new Set(tg.filter(t=>!t.isStage).map(t=>t.name));
  const each=fn=>tg.forEach((t,ti)=>{for(const id in t.blocks){const b=t.blocks[id];if(isBlk(b))fn(t,ti,id,b)}});
  const top=(t,id)=>{let b=t.blocks[id],c=id;while(b&&b.parent){c=b.parent;b=t.blocks[c]}return b?b.opcode:''};
  const inLoop=(t,id)=>{let c=id,b=t.blocks[id];while(b&&b.parent){const p=t.blocks[b.parent];if(p&&LOOP.has(p.opcode)&&p.next!==c)return true;c=b.parent;b=p}return false};
  const subtree=(t,id,fn)=>{const b=t.blocks[id];if(!isBlk(b))return false;if(fn(b))return true;return Object.values(b.inputs||{}).some(i=>typeof i[1]==='string'&&subtree(t,i[1],fn))};
  const chain=(t,id)=>{const r=[];while(id){const b=t.blocks[id];if(!isBlk(b))break;r.push(b);id=b.next}return r};
  const menuVal=(t,b,n)=>{const v=b.inputs&&b.inputs[n]&&b.inputs[n][1];if(Array.isArray(v))return v[1];const s=typeof v==='string'&&t.blocks[v];if(s&&s.shadow){const k=Object.keys(s.fields||{})[0];return k?s.fields[k][0]:null}return null};
  const send=new Map(),recv=new Map(),push=(m,k,r)=>{if(!m.has(k))m.set(k,[]);m.get(k).push(r)};
  const zen=new Map(),TXTIN=words('MESSAGE QUESTION STRING1 STRING2');
  let dyn=false,hasFlag=false;const vars=new Map(),owner={},clones=[],cloneMade=[],defs={},calls={};
  tg.forEach((t,ti)=>{for(const[k,v]of Object.entries(t.variables||{}))owner[k]={ti,kind:'v',name:v[0]};for(const[k,v]of Object.entries(t.lists||{}))owner[k]={ti,kind:'l',name:v[0]}});
  const useVar=(name,id,ti,bid)=>{if(!id||!owner[id])return;const key=owner[id].kind+':'+name;if(!vars.has(key))vars.set(key,new Map());const m=vars.get(key);if(!m.has(id))m.set(id,[]);m.get(id).push([ti,bid])};
  each((t,ti,id,b)=>{const op=b.opcode;
    if(op==='event_whenflagclicked')hasFlag=true;
    if(op==='event_broadcast'||op==='event_broadcastandwait'){const n=menuVal(t,b,'BROADCAST_INPUT');if(n==null)dyn=true;else push(send,n,[ti,id])}
    if(op==='event_whenbroadcastreceived')push(recv,b.fields.BROADCAST_OPTION[0],[ti,id]);
    for(const k of ['VARIABLE','LIST'])if(b.fields&&b.fields[k]&&op!=='data_variable_menu')useVar(b.fields[k][0],b.fields[k][1],ti,id);
    for(const i of Object.values(b.inputs||{}))if(Array.isArray(i[1])&&(i[1][0]===12||i[1][0]===13))useVar(i[1][1],i[1][2],ti,id);
    if(op==='control_start_as_clone')clones.push([ti,id]);
    if(op==='control_create_clone_of'){const n=menuVal(t,b,'CLONE_OPTION');cloneMade.push(n==='_myself_'?t.name:n)}
    if(op==='procedures_definition'){const p=t.blocks[inpId(b,'custom_block')];if(p&&p.mutation)(defs[ti+':'+p.mutation.proccode]=[ti,id])}
    if(op==='procedures_call'&&b.mutation)(calls[ti+':'+b.mutation.proccode]=calls[ti+':'+b.mutation.proccode]||[]).push([ti,id]);
    if(MENUSPRITE.has(op)&&b.shadow){const k=Object.keys(b.fields||{})[0];const v=k&&b.fields[k][0];if(v&&!V[v]&&!names.has(v)&&!(op==='sensing_of_object_menu'))add('red','「'+v+'」というスプライトがありません',ti,'ブロックの中で、存在しない名前のスプライトを指しています。スプライトの名前を変えたか、消した可能性があります。','「このブロックはどのスプライトのことを言ってるの?」と聞いて、メニューから選び直してもらう',[[ti,b.parent||id]])}
    if(op==='control_if'||op==='control_if_else'){const c=inpId(b,'CONDITION');
      if(!c)add('red','「もし」の条件が空です',ti,'六角形のブロックが入っていないので、中身は実行されません。','「どんなときに、これをしたいの?」と聞いてみる',[[ti,id]]);
      else if(subtree(t,c,x=>SENSE.has(x.opcode))&&!inLoop(t,id)&&/whenflagclicked|whenbroadcastreceived|start_as_clone|whenbackdrop/.test(top(t,id)))add('warn','「もし」が1回しか調べられていません',ti,'「ずっと」や「繰り返す」の中にないので、始まった瞬間に1回だけ調べて終わります。キーや「触れた」の判定は、そのとき起きていないと何もしません。','「このもし、いつ調べてると思う?」と聞いてみる。直すなら「ずっと」の中に入れる',[[ti,id]])}
    if(op==='control_wait_until'||op==='control_repeat_until'){if(!inpId(b,'CONDITION'))add('red','「〜まで」の条件が空です',ti,'条件が空なので、思った動きになりません。','六角形のブロックを入れ忘れていないか一緒に見る',[[ti,id]])}
    if(C.has(op)&&!inpId(b,'SUBSTACK'))add('warn','中身が空のブロックがあります',ti,'「'+(T[op]||op).replace(/\{.*?\}/g,'…')+'」の中に何も入っていません。','入れるつもりだったブロックが、外にはみ出していないか探してもらう',[[ti,id]]);
    if((op==='control_repeat'||op==='control_forever')&&!pen(t)){const ch=chain(t,inpId(b,'SUBSTACK'));if(ch.some(x=>ANIM.has(x.opcode))&&!ch.some(x=>WAIT.has(x.opcode)))add('info','動きが速すぎて見えにくいかもしれません',ti,'繰り返しの中に「待つ」がないので、1秒に約30回のペースで動きます。'+(op==='control_repeat'?'回数が少ないと一瞬で終わります。':'コスチューム切り替えはチカチカして見えます。'),'「ゆっくり見たい?」と聞いて、「0.1秒待つ」を入れてみる',[[ti,id]])}
    if(['motion_gotoxy','motion_setx','motion_sety','motion_glidesecstoxy'].includes(op)){for(const[k,lim]of[['X',240],['Y',180]]){const v=b.inputs&&b.inputs[k]&&b.inputs[k][1];if(Array.isArray(v)&&Math.abs(+v[1])>lim+20){add('warn','ステージの外の座標です',ti,k.toLowerCase()+'座標が '+v[1]+' になっています。ステージは x が -240〜240、y が -180〜180 です。','「そこってステージのどのへん?」と聞いてみる',[[ti,id]]);break}}}
    for(const[k,i]of Object.entries(b.inputs||{})){const v=i[1];if(Array.isArray(v)&&zenNum(v[0],v[1])&&(v[0]!==10||!TXTIN.has(k)))push(zen,ti,{id,x:v[1]})}
    if(b.shadow&&/^math_/.test(op)&&b.fields&&b.fields.NUM&&zenNum(4,b.fields.NUM[0]))push(zen,ti,{id:b.parent||id,x:b.fields.NUM[0]});
    if(op==='looks_seteffectto'&&b.fields.EFFECT&&b.fields.EFFECT[0]==='GHOST'){const v=b.inputs.VALUE&&b.inputs.VALUE[1];if(Array.isArray(v)&&+v[1]>=100)add('info','幽霊の効果が100で、見えなくなります',ti,'幽霊の効果を100にすると、完全に透明になります。','わざと消しているのか確認する',[[ti,id]])}
  });
  for(const[ti,zs]of zen){const ex=[...new Set(zs.map(z=>z.x))].slice(0,5).map(x=>{const f=fixNum(x),w=why(x);return '「'+x+'」→'+(numLike(f)?'「'+f+'」':'数字だけにする')+(w?'('+w+')':'')}).join('、');
    add('red','数として読めない数字があります('+zs.length+' か所)',ti,ex+'。Scratchは全角の数字や、マイナスに見える別の文字を数として読めないので、0として扱ったり、くらべても一致しなかったりします。','「この数字、日本語入力のままで打ってない?」と聞く。半角/全角キーで切り替えて打ち直してもらう',zs.map(z=>[ti,z.id]))}
  for(const[n,rs]of send)if(!recv.has(n)){const sim=[...recv.keys()].filter(r=>near(r,n));
    add('red','メッセージ「'+n+'」を受け取るスクリプトがありません',rs[0][0],sim.length?'「'+sim.join('」「')+'」を受け取ったとき はあります。名前が少しちがうかもしれません。':'「'+n+'」を送っていますが、「'+n+' を受け取ったとき」がどこにもありません。','送る側と受け取る側の名前を、声に出して読みくらべてもらう',[...rs,...sim.flatMap(s=>recv.get(s))]);sim.forEach(s=>recv.get(s).paired=1)}
  if(!dyn)for(const[n,rs]of recv)if(!send.has(n)&&!rs.paired)add('warn','「'+n+' を受け取ったとき」が動きません',rs[0][0],'どこからもこのメッセージを送っていません。','「このメッセージは、だれが送るの?」と聞いてみる',rs);
  for(const[key,m]of vars)if(m.size>1){const name=key.slice(2);const who=[...m.keys()].map(id=>{const o=owner[id];return tg[o.ti].isStage?'すべてのスプライト用':'「'+tg[o.ti].name+'」のみ'}).join('、');
    add('red',(key[0]==='l'?'リスト':'変数')+'「'+name+'」が別々のものに分かれています',null,'同じ名前ですが、'+who+' の別々の'+(key[0]==='l'?'リスト':'変数')+'です。片方で変えても、もう片方は変わりません。','「この'+name+'、どのスプライトでも同じものを使いたい?」と聞く。直すなら「すべてのスプライト用」で1つにまとめる',[...m.values()].flat())}
  for(const[ti,id]of clones){const n=tg[ti].name;if(!cloneMade.includes(n))add('red','クローンが作られていません',ti,'「クローンされたとき」がありますが、「'+n+' のクローンを作る」がどこにもありません。','「クローンはどこで作ってる?」と聞いてみる',[[ti,id]])}
  for(const k in calls)if(!defs[k])add('red','定義のないブロックを使っています',+k.split(':')[0],'「'+k.split(':').slice(1).join(':').replace(/%[snb]/g,'…')+'」の「ブロック定義」がこのスプライトにありません。別のスプライトからコピーしたときによく起きます。','「このブロック、どこで作った?」と聞いてみる',calls[k]);
  for(const k in defs)if(!calls[k])add('info','作ったブロックが使われていません',+k.split(':')[0],'「ブロック定義」がありますが、どこからも呼ばれていません。','使うのを忘れていないか確認する',[defs[k]]);
  tg.forEach((t,ti)=>{const tops=Object.entries(t.blocks).filter(([,b])=>isBlk(b)&&b.topLevel&&!b.shadow);if(!tops.length)return;
    const hats=tops.filter(([,b])=>HAT(b.opcode)),loose=tops.filter(([,b])=>!HAT(b.opcode)&&!R.has(b.opcode)&&!B.has(b.opcode)&&!b.opcode.endsWith('_menu'));
    if(!hats.length&&loose.length)add('red','スクリプトのはじまりがありません',ti,'「緑の旗が押されたとき」などの帽子型ブロックがないので、このスプライトのブロックはどれも動きません。','「これはいつ動き出すの?」と聞いて、イベントのブロックをつけてもらう',loose.map(([id])=>[ti,id]));
    else if(loose.length)add('warn','イベントにつながっていないブロックがあります('+loose.length+' か所)',ti,'帽子型のブロックの下につながっていないので、このままでは動きません。少し離れているだけのことも多いです。','「このブロックはどこにくっつけたかった?」と聞いてみる',loose.map(([id])=>[ti,id]));
    if(!t.isStage&&t.visible===false&&!pen(t)&&!Object.values(t.blocks).some(b=>isBlk(b)&&b.opcode==='looks_show'))add('warn','最初から隠れていて、表示するブロックがありません',ti,'スプライトが「隠す」状態のままで、「表示する」がどこにもありません。','「このスプライト、いつ出てくるの?」と聞いてみる',hats.length?[[ti,hats[0][0]]]:[]);
    if(!t.isStage&&typeof t.size==='number'&&t.size<5)add('warn','大きさがとても小さいです',ti,'大きさが '+Math.round(t.size)+' %で、ほとんど見えません。','',[])});
  if(!hasFlag)add('info','「緑の旗が押されたとき」がありません',null,'緑の旗を押しても何も始まりません。キーやクリックで始める作品なら問題ありません。','「どうやって始める作品?」と聞いてみる',[]);
  const o={red:0,warn:1,info:2};F.sort((a,b)=>o[a.sev]-o[b.sev]);return F}

async function readSb3(buf){
  const u=new Uint8Array(buf),dv=new DataView(buf);
  if(u[0]!==0x50||u[1]!==0x4b)throw new Error('sb3ファイルではないようです。');
  let e=-1;for(let i=u.length-22;i>=Math.max(0,u.length-65557);i--)if(dv.getUint32(i,true)===0x06054b50){e=i;break}
  if(e<0)throw new Error('ファイルが壊れているようです。');
  let p=dv.getUint32(e+16,true);const n=dv.getUint16(e+10,true);
  for(let k=0;k<n;k++){const m=dv.getUint16(p+10,true),cs=dv.getUint32(p+20,true),nl=dv.getUint16(p+28,true),xl=dv.getUint16(p+30,true),cl=dv.getUint16(p+32,true),lo=dv.getUint32(p+42,true);
    const name=new TextDecoder().decode(u.subarray(p+46,p+46+nl));
    if(name==='project.json'){const s=lo+30+dv.getUint16(lo+26,true)+dv.getUint16(lo+28,true),data=u.subarray(s,s+cs);
      if(m===0)return new TextDecoder().decode(data);
      if(m===8)return await new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text();
      throw new Error('この圧縮形式には対応していません。')}
    p+=46+nl+xl+cl}
  throw new Error('作品データ(project.json)が見つかりません。Scratch 2 の作品(.sb2)には対応していません。')}

const SAMPLE={targets:[{isStage:true,name:'Stage',variables:{},blocks:{}},
{isStage:false,name:'ネコ',visible:true,size:100,variables:{v1:['スコア',0]},blocks:{
a1:{opcode:'event_whenflagclicked',next:'a2',parent:null,inputs:{},fields:{},topLevel:true},
a2:{opcode:'motion_gotoxy',next:'a3',parent:'a1',inputs:{X:[1,[4,'0']],Y:[1,[4,'ー１２０']]},fields:{}},
a3:{opcode:'data_setvariableto',next:'a4',parent:'a2',inputs:{VALUE:[1,[10,'0']]},fields:{VARIABLE:['スコア','v1']}},
a4:{opcode:'control_if',next:null,parent:'a3',inputs:{CONDITION:[2,'a5'],SUBSTACK:[2,'a6']},fields:{}},
a5:{opcode:'sensing_keypressed',next:null,parent:'a4',inputs:{KEY_OPTION:[1,'a5m']},fields:{}},
a5m:{opcode:'sensing_keyoptions',next:null,parent:'a5',inputs:{},fields:{KEY_OPTION:['right arrow',null]},shadow:true},
a6:{opcode:'motion_changexby',next:null,parent:'a4',inputs:{DX:[1,[4,'10']]},fields:{}},
b1:{opcode:'event_whenkeypressed',next:'b2',parent:null,inputs:{},fields:{KEY_OPTION:['space',null]},topLevel:true},
b2:{opcode:'event_broadcast',next:null,parent:'b1',inputs:{BROADCAST_INPUT:[1,[11,'うつ','m1']]},fields:{}},
c1:{opcode:'looks_sayforsecs',next:null,parent:null,inputs:{MESSAGE:[1,[10,'がんばれ!']],SECS:[1,[4,'2']]},fields:{},topLevel:true}}},
{isStage:false,name:'弾',visible:false,size:60,variables:{v2:['スコア',0]},blocks:{
d1:{opcode:'event_whenbroadcastreceived',next:'d2',parent:null,inputs:{},fields:{BROADCAST_OPTION:['うっ','m2']},topLevel:true},
d2:{opcode:'motion_goto',next:'d3',parent:'d1',inputs:{TO:[1,'d2m']},fields:{}},
d2m:{opcode:'motion_goto_menu',next:null,parent:'d2',inputs:{},fields:{TO:['ネコ',null]},shadow:true},
d3:{opcode:'control_repeat',next:null,parent:'d2',inputs:{TIMES:[1,[6,'10']],SUBSTACK:[2,'d4']},fields:{}},
d4:{opcode:'motion_changeyby',next:'d5',parent:'d3',inputs:{DY:[1,[4,'10']]},fields:{}},
d5:{opcode:'control_if',next:null,parent:'d4',inputs:{CONDITION:[2,'d6'],SUBSTACK:[2,'d7']},fields:{}},
d6:{opcode:'sensing_touchingobject',next:null,parent:'d5',inputs:{TOUCHINGOBJECTMENU:[1,'d6m']},fields:{}},
d6m:{opcode:'sensing_touchingobjectmenu',next:null,parent:'d6',inputs:{},fields:{TOUCHINGOBJECTMENU:['_edge_',null]},shadow:true},
d7:{opcode:'data_changevariableby',next:null,parent:'d5',inputs:{VALUE:[1,[4,'1']]},fields:{VARIABLE:['スコア','v2']}}}}]};

function render(proj){
  if(!proj||!Array.isArray(proj.targets))throw new Error('Scratch 3 の作品データではないようです。');
  const F=analyze(proj);FL={};
  F.forEach((f,i)=>{f.n=i+1;f.refs.forEach(([ti,id])=>{const k=ti+':'+id;if(!FL[k])FL[k]={sev:f.sev,n:i+1}})});
  const tg=proj.targets;
  const order=[...tg.keys()].filter(i=>!tg[i].isStage).concat(tg.findIndex(t=>t.isStage)).filter(i=>i>=0);
  const tops=t=>Object.entries(t.blocks).filter(([,b])=>isBlk(b)&&b.topLevel&&!b.shadow).sort((a,b)=>(a[1].y||0)-(b[1].y||0)||(a[1].x||0)-(b[1].x||0));
  const html=order.map(i=>{const t=tg[i],ts=tops(t);
    return '<section class="sprite" id="s'+i+'"><h4>'+esc(t.isStage?'ステージ':t.name)+'<small>スクリプト '+ts.length+' 個'+(t.isStage?'':t.visible===false?'・最初は隠れている':'')+'</small></h4>'+(ts.length?ts.map(([id])=>'<div class="script code">'+stack(t,id)+'</div>').join(''):'<p class="hole">ブロックはありません</p>')+'</section>'}).join('');
  const text=toText(proj,order,tops);
  return {findings:F,html,text};
}
function toText(proj,order,tops){
  const tg=proj.targets,box=document.createElement('div'),out=[];
  const walk=(el,d)=>{for(const c of el.children){
    if(c.classList.contains('b')){
      const parts=[...c.children];
      for(const p of parts){
        if(p.classList.contains('lab'))out.push('  '.repeat(d)+p.textContent.replace(/\s+/g,' ').trim());
        else if(p.classList.contains('sub'))walk(p,d+1);
      }
      if(c.querySelector(':scope>.sub'))out.push('  '.repeat(d)+'(ここまで)');
    } else if(c.classList.contains('hole'))out.push('  '.repeat(d)+'(中身が空)');
  }};
  for(const i of order){const t=tg[i],ts=tops(t);
    out.push('■ '+(t.isStage?'ステージ':'スプライト「'+t.name+'」')+(t.isStage?'':t.visible===false?'(最初は隠れている)':''));
    if(t.variables&&Object.keys(t.variables).length)out.push('  '+(t.isStage?'すべてのスプライト用の変数':'このスプライトのみの変数')+':'+Object.values(t.variables).map(v=>v[0]).join('、'));
    if(!ts.length){out.push('  (ブロックなし)');continue}
    ts.forEach(([id],k)=>{
      box.innerHTML=stack(t,id);
      box.querySelectorAll('.chip').forEach(c=>{c.textContent=c.classList.contains('menu')?'['+c.textContent+' ▼]':'('+c.textContent+')'});
      box.querySelectorAll('.rep').forEach(c=>{c.insertBefore(document.createTextNode(c.classList.contains('bool')?'<':'('),c.firstChild);c.appendChild(document.createTextNode(c.classList.contains('bool')?'>':')'))});
      out.push('  --- スクリプト '+(k+1)+' ---');walk(box,1);
    });
    out.push('');
  }
  return out.join('\n');
}
/* 指摘 f に関係するスクリプト(帽子ブロックからのひとまとまり)を返す: [{sprite, html}] */
function scriptsFor(proj,f,max){
  const tg=proj.targets,seen=new Set(),out=[];
  for(const[ti,id]of f.refs){const t=tg[ti];if(!t||!isBlk(t.blocks[id]))continue;
    let c=id,b=t.blocks[id];while(b&&b.parent&&isBlk(t.blocks[b.parent])){c=b.parent;b=t.blocks[c]}
    const k=ti+':'+c;if(seen.has(k))continue;seen.add(k);
    const save=FL;FL={};f.refs.forEach(([a,i])=>{FL[a+':'+i]={sev:f.sev,n:f.n}});
    out.push({sprite:t.isStage?'ステージ':t.name,html:stack(t,c)});FL=save}
  return {list:out.slice(0,max||out.length),more:Math.max(0,out.length-(max||out.length))}}
window.Checker={readSb3,analyze,render,scriptsFor,esc};
})();
