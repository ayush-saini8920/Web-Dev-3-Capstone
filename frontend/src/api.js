const BASE=(import.meta.env.VITE_API_URL||"http://localhost:5000/api").replace(/\/$/,"");
export const token=()=>localStorage.getItem("sn_access");
export const savedUser=()=>{try{return JSON.parse(localStorage.getItem("sn_user")||"null")}catch{return null}};
export function save(data){if(data.accessToken)localStorage.setItem("sn_access",data.accessToken);if(data.refreshToken)localStorage.setItem("sn_refresh",data.refreshToken);if(data.user)localStorage.setItem("sn_user",JSON.stringify(data.user))}
export function clear(){["sn_access","sn_refresh","sn_user"].forEach(k=>localStorage.removeItem(k))}
async function request(path,options={},retry=true){
 const headers={...(options.body?{"Content-Type":"application/json"}:{}),...(options.headers||{})};if(token())headers.Authorization=`Bearer ${token()}`;
 let res=await fetch(`${BASE}${path}`,{...options,headers});
 if(res.status===401&&retry&&localStorage.getItem("sn_refresh")&&path!=="/auth/refresh"){
  const rr=await fetch(`${BASE}/auth/refresh`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({refreshToken:localStorage.getItem("sn_refresh")})});
  if(rr.ok){save(await rr.json());return request(path,options,false)}clear();
 }
 const data=await res.json().catch(()=>({}));if(!res.ok)throw new Error(data.message||`Request failed (${res.status})`);return data;
}
export const api={
 register:b=>request("/auth/register",{method:"POST",body:JSON.stringify(b)},false),
 login:b=>request("/auth/login",{method:"POST",body:JSON.stringify(b)},false),
 logout:()=>request("/auth/logout",{method:"POST"},false),me:()=>request("/users/me"),
 tasks:q=>request(`/tasks${q?`?${q}`:""}`),summary:()=>request("/tasks/summary"),
 create:b=>request("/tasks",{method:"POST",body:JSON.stringify(b)}),
 update:(id,b)=>request(`/tasks/${id}`,{method:"PATCH",body:JSON.stringify(b)}),
 remove:id=>request(`/tasks/${id}`,{method:"DELETE"})
};