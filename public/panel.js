const $ = s => document.querySelector(s);
const grid = $('#grid');
const city = $('select');
const urgent = $('#urgent');
const input = $('#num');
let current = 0;
const icons = [
    'M10 19S3 12 3 8a7 7 0 1 1 14 0c0 4-7 11-7 11M13 8a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
    'M19 10a9 9 0 1 1-18 0 9 9 0 1 1 18 0M10 4v6l4 2'
];
function add(parent,tag,text,cls=''){
    const el=document.createElement(tag);
    el.className=cls;
    el.textContent=text;
    parent.append(el);
    return el;
}
function card(){ return add(grid,'article',''); }
function offer(o){
    const box=card();
    const row=add(box,'div','','row');
    add(row,'b','OFERTA #'+o.id);
    add(row,'em',o.urgente?'Urgente':'No urgente',o.urgente?'hot':'');
    add(box,'h3',o.puesto);
    add(box,'p',o.clinica);
    const meta=add(box,'div','','meta');
    [o.ciudad+' · '+o.distanciaKm.toLocaleString('es-ES')+' km',o.horario].forEach((value,i)=>{
        const line=add(meta,'div',value);
        line.insertAdjacentHTML('afterbegin','<svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6"><path d="'+icons[i]+'"/></svg>');
    });
}
function reset(){
    input.value='';
    city.value='';
    urgent.setAttribute('aria-pressed','false');
}
async function load(page='ofertas',id=''){
    const request=++current;
    let path='/api/'+page;
    if(id) path+='/'+encodeURIComponent(id);
    else if(city.value) path+='/ciudad/'+encodeURIComponent(city.value);
    else if(urgent.getAttribute('aria-pressed')==='true') path+='/urgentes';
    $('#filters').hidden=page!=='ofertas';
    document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('active',b.dataset.page===page));
    $('details').open=false;
    $('pre').textContent='';
    $('h2').textContent='Consultando…';
    $('code').textContent='GET '+path;
    grid.replaceChildren();
    try{
        const res=await fetch(path,{cache:'no-store'});
        const data=await res.json();
        if(request!==current)return;
        $('#estado').textContent='Servidor conectado';
        $('code').textContent='GET '+path+' · HTTP '+res.status;
        $('pre').textContent=JSON.stringify(data,null,2);
        if(!res.ok){
            $('h2').textContent='Resultado de la búsqueda';
            const box=card();
            box.className='error';
            add(box,'b','ERROR '+res.status);
            add(box,'h3',data.error);
            add(box,'p','No existe una oferta con el ID '+id+'. Prueba otro número.');
            add(box,'button','Ver todas las ofertas').onclick=()=>{reset();load()};
        }else if(page==='ciudades'){
            $('h2').textContent='Ciudades con ofertas';
            for(const name of data){
                const box=card();
                add(box,'h3',name);
                add(box,'button','Ver ofertas →').onclick=()=>{reset();city.value=name;load()};
            }
        }else if(page==='resumen'){
            $('h2').textContent='Resumen de ofertas';
            for(const [key,label] of Object.entries({total:'Ofertas en total',urgentes:'Urgentes',noUrgentes:'No urgentes'})){
                const box=card();
                add(box,'strong',data[key]);
                add(box,'p',label);
            }
        }else{
            const items=id?[data]:data;
            $('h2').textContent=id?'Detalle de la oferta':'Ofertas disponibles ('+items.length+')';
            items.forEach(offer);
            if(!items.length)add(grid,'p','No hay ofertas para esta búsqueda.');
        }
    }catch{
        if(request!==current)return;
        $('#estado').textContent='Sin conexión';
        $('h2').textContent='No se pudo consultar el servidor';
        add(grid,'button','Reintentar').onclick=()=>load(page,id);
    }
}
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>{reset();load(b.dataset.page)});
$('form').onsubmit=e=>{
    e.preventDefault();
    city.value='';
    urgent.setAttribute('aria-pressed','false');
    load('ofertas',input.value);
};
city.onchange=()=>{input.value='';urgent.setAttribute('aria-pressed','false');load()};
urgent.onclick=()=>{
    const active=urgent.getAttribute('aria-pressed')==='true';
    reset();
    urgent.setAttribute('aria-pressed',String(!active));
    load();
};
$('#reset').onclick=()=>{reset();load()};
fetch('/api/ciudades').then(r=>r.json()).then(names=>{
    names.forEach(name=>city.add(new Option(name,name)));
}).catch(()=>city.disabled=true);
load();
