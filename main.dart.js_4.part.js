((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={bq2:function bq2(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},bq3:function bq3(){},a1B:function a1B(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},auE:function auE(){},Gv:function Gv(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},O4:function O4(d,e,f){var _=this
_.b=_.w=null
_.c=!1
_.IN$=d
_.f9$=e
_.b4$=f
_.a=null},asH:function asH(d,e,f,g,h,i,j){var _=this
_.cS=d
_.y1=e
_.y2=f
_.bz$=g
_.ao$=h
_.dQ$=i
_.b=_.dy=null
_.c=0
_.y=_.d=null
_.z=!0
_.Q=null
_.as=!1
_.at=null
_.ay=$
_.ch=j
_.CW=!1
_.cx=$
_.cy=!0
_.db=!1
_.dx=$},apP:function apP(d){this.a=d},
Er(d,e,f,g,h,i,j,k,l,m,n){var x,w=null
if(k==null){if(l!==!0)x=l==null&&e==null&&m===C.X
else x=!0
x=x?C.i3:w}else x=k
return new B.LI(h,new B.rE(f,g,!0,!0,!0,B.Ih(),w),j,m,!1,e,l,x,w,n,w,0,d,w,g,C.lz,C.L,w,w,C.N,C.bg,i)},
We(d,e,f,g,h,i,j,k){var x,w=null
if(j==null){x=d==null
x=x?C.i3:w}else x=j
return new A.Wd(f,new B.rE(g,h,!0,!0,!0,B.Ih(),w),i,C.X,!1,d,w,x,w,k,w,0,w,w,h,C.lz,e,w,w,C.N,C.bg,w)},
Wd:function Wd(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,a0){var _=this
_.to=d
_.x1=e
_.dx=f
_.c=g
_.d=h
_.e=i
_.f=j
_.r=k
_.w=l
_.x=m
_.y=n
_.z=o
_.Q=p
_.as=q
_.at=r
_.ax=s
_.ay=t
_.ch=u
_.CW=v
_.cx=w
_.cy=x
_.a=a0},
cje(d,e){return new A.auD(e,d,null)},
auD:function auD(d,e,f){this.f=d
this.d=e
this.a=f}},D
B=c[0]
C=c[2]
A=a.updateHolder(c[12],A)
D=c[24]
A.bq2.prototype={
aNr(d){var x=this.c
return d.NF(this.d,x,x)},
l(d){var x=this
return"SliverGridGeometry("+C.b.ed(B.b(["scrollOffset: "+B.r(x.a),"crossAxisOffset: "+B.r(x.b),"mainAxisExtent: "+B.r(x.c),"crossAxisExtent: "+B.r(x.d)],y.x),", ")+")"}}
A.bq3.prototype={}
A.a1B.prototype={
aNQ(d){var x=this.b
if(x>0)return Math.max(0,this.a*C.d.fI(d/x)-1)
return 0},
bag(d){var x,w,v=this
if(v.f){x=v.c
w=v.e
return v.a*x-d-w-(x-w)}return d},
a1f(d){var x=this,w=x.a,v=C.c.ae(d,w)
return new A.bq2(C.c.bB(d,w)*x.b,x.bag(v*x.c),x.d,x.e)},
aEI(d){var x
if(d===0)return 0
x=this.b
return x*(C.c.bB(d-1,this.a)+1)-(x-this.d)}}
A.auE.prototype={}
A.Gv.prototype={
Se(d){var x=this,w=x.c,v=x.a,u=Math.max(0,d.w-w*(v-1))/v,t=x.e
if(t==null)t=u/x.d
return new A.a1B(v,t+x.b,u+w,t,u,B.o0(d.x))},
on(d){var x=this
return d.a!==x.a||d.b!==x.b||d.c!==x.c||d.d!==x.d||d.e!=x.e}}
A.O4.prototype={
l(d){return"crossAxisOffset="+B.r(this.w)+"; "+this.aSW(0)}}
A.asH.prototype={
hN(d){if(!(d.b instanceof A.O4))d.b=new A.O4(!1,null,null)},
saOa(d){var x=this
if(x.cS===d)return
if(B.z(d)!==B.z(x.cS)||d.on(x.cS))x.W()
x.cS=d},
Id(d){var x=d.b
x.toString
x=y.t.a(x).w
x.toString
return x},
bY(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=null,a8=y.z.a(B.l.prototype.gaa.call(a6)),a9=a6.y1
a9.R8=!1
x=a8.d
w=x+a8.z
v=w+a8.Q
u=a6.cS.Se(a8)
t=u.b
s=t>1e-10?u.a*C.d.bB(w,t):0
r=isFinite(v)?u.aNQ(v):a7
if(a6.ao$!=null){q=a6.aE9(s)
a6.E0(q,r!=null?a6.aEb(r):0)}else a6.E0(0,0)
p=u.a1f(s)
if(a6.ao$==null)if(!a6.aaF(s,p.a)){o=u.aEI(a9.gIc())
a6.dy=B.oW(a7,!1,a7,a7,o,0,0,o,a7)
a9.Ek()
return}n=p.a
m=n+p.c
t=a6.ao$
t.toString
t=t.b
t.toString
l=y.c
t=l.a(t).b
t.toString
k=t-1
t=y.t
j=a7
for(;k>=s;--k){i=u.a1f(k)
h=i.c
g=a6.aIu(a8.NF(i.d,h,h))
f=g.b
f.toString
t.a(f)
e=i.a
f.a=e
f.w=i.b
if(j==null)j=g
m=Math.max(m,e+h)}if(j==null){h=a6.ao$
h.toString
h.hF(p.aNr(a8))
j=a6.ao$
h=j.b
h.toString
t.a(h)
h.a=n
h.w=p.b}h=j.b
h.toString
h=l.a(h).b
h.toString
k=h+1
h=B.k(a6).i("aa.1")
f=r!=null
for(;;){if(!(!f||k<=r)){d=!1
break}i=u.a1f(k)
e=i.c
a0=a8.NF(i.d,e,e)
a1=j.b
a1.toString
g=h.a(a1).b4$
if(g!=null){a1=g.b
a1.toString
a1=l.a(a1).b
a1.toString
a1=a1!==k}else a1=!0
if(a1){g=a6.aIs(a0,j)
if(g==null){d=!0
break}}else g.hF(a0)
a1=g.b
a1.toString
t.a(a1)
a2=i.a
a1.a=a2
a1.w=i.b
m=Math.max(m,a2+e);++k
j=g}t=a6.dQ$
t.toString
t=t.b
t.toString
t=l.a(t).b
t.toString
a3=d?m:a9.ad7(a8,s,t,n,m)
a4=a6.I5(a8,Math.min(x,n),m)
a5=a6.NY(a8,n,m)
a6.dy=B.oW(a5,a3>a4||x>0||a8.f!==0,a7,a7,a3,a4,0,a3,a7)
if(a3===m)a9.R8=!0
a9.Ek()}}
A.apP.prototype={
v1(d){return new A.apP(this.tO(d))},
gaaO(){return!1},
gv0(){return!1}}
A.Wd.prototype={
aDX(d){return A.cje(this.x1,this.to)}}
A.auD.prototype={
b3(d){var x=new A.asH(this.f,y.v.a(d),B.x(y.e,y.g),0,null,null,B.an(y.d))
x.bf()
return x},
bc(d,e){e.saOa(this.f)},
ad6(d,e,f,g,h){var x,w
this.aSX(d,e,f,g,h)
x=this.f.Se(d)
w=this.d.gIH()
w.toString
w=x.aEI(w)
return w}}
var z=a.updateTypes([]);(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.I,[A.bq2,A.bq3,A.auE])
w(A.a1B,A.bq3)
w(A.Gv,A.auE)
w(A.O4,B.iS)
w(A.asH,B.rt)
w(A.apP,B.xB)
w(A.Wd,B.SU)
w(A.auD,B.q9)})()
B.n6(b.typeUniverse,JSON.parse('{"O4":{"iS":[],"xJ":[],"fo":["o"],"ra":[],"ec":[]},"asH":{"rt":[],"f0":[],"aa":["o","iS"],"l":[],"au":[],"aa.1":"iS","aa.0":"o"},"Wd":{"a9":[],"d":[]},"auD":{"q9":[],"aA":[],"d":[]}}'))
var y={d:B.ad("hN"),x:B.ad("m<f>"),g:B.ad("o"),z:B.ad("rF"),t:B.ad("O4"),v:B.ad("Ba"),c:B.ad("iS"),e:B.ad("n")};(function constants(){D.kQ=new B.a8(16,12,16,12)
D.d4=new A.apP(null)})()};
(a=>{a["Nb2Zd7pZq1PueAVweWqjym0oZZo="]=a.current})($__dart_deferred_initializers__);