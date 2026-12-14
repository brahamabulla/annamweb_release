((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={bsu:function bsu(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},bsv:function bsv(){},a2g:function a2g(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},aw0:function aw0(){},H7:function H7(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},OF:function OF(d,e,f){var _=this
_.b=_.w=null
_.c=!1
_.IN$=d
_.fa$=e
_.b3$=f
_.a=null},au0:function au0(d,e,f,g,h,i,j){var _=this
_.cS=d
_.y1=e
_.y2=f
_.bA$=g
_.ao$=h
_.dR$=i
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
_.dx=$},tb:function tb(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.r=i
_.w=j},ar5:function ar5(d){this.a=d},
F3(d,e,f,g,h,i,j,k,l,m,n){var x,w=null
if(k==null){if(l!==!0)x=l==null&&e==null&&m===C.X
else x=!0
x=x?C.i3:w}else x=k
return new B.Mj(h,new A.tb(f,g,!0,!0,!0,B.IU(),w),j,m,!1,e,l,x,w,n,w,0,d,w,g,C.lA,C.L,w,w,C.N,C.bg,i)},
WU(d,e,f,g,h,i,j,k){var x,w=null
if(j==null){x=d==null
x=x?C.i3:w}else x=j
return new A.WT(f,new A.tb(g,h,!0,!0,!0,B.IU(),w),i,C.X,!1,d,w,x,w,k,w,0,w,w,h,C.lA,e,w,w,C.N,C.bg,w)},
WT:function WT(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,a0){var _=this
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
clN(d,e){return new A.aw_(e,d,null)},
aw_:function aw_(d,e,f){this.f=d
this.d=e
this.a=f}},D
B=c[0]
C=c[2]
A=a.updateHolder(c[14],A)
D=c[27]
A.bsu.prototype={
aNC(d){var x=this.c
return d.NG(this.d,x,x)},
l(d){var x=this
return"SliverGridGeometry("+C.b.ed(B.b(["scrollOffset: "+B.t(x.a),"crossAxisOffset: "+B.t(x.b),"mainAxisExtent: "+B.t(x.c),"crossAxisExtent: "+B.t(x.d)],y.x),", ")+")"}}
A.bsv.prototype={}
A.a2g.prototype={
aO0(d){var x=this.b
if(x>0)return Math.max(0,this.a*C.d.fJ(d/x)-1)
return 0},
bax(d){var x,w,v=this
if(v.f){x=v.c
w=v.e
return v.a*x-d-w-(x-w)}return d},
a1j(d){var x=this,w=x.a,v=C.c.ae(d,w)
return new A.bsu(C.c.bB(d,w)*x.b,x.bax(v*x.c),x.d,x.e)},
aEV(d){var x
if(d===0)return 0
x=this.b
return x*(C.c.bB(d-1,this.a)+1)-(x-this.d)}}
A.aw0.prototype={}
A.H7.prototype={
Sf(d){var x=this,w=x.c,v=x.a,u=Math.max(0,d.w-w*(v-1))/v,t=x.e
if(t==null)t=u/x.d
return new A.a2g(v,t+x.b,u+w,t,u,B.oq(d.x))},
op(d){var x=this
return d.a!==x.a||d.b!==x.b||d.c!==x.c||d.d!==x.d||d.e!=x.e}}
A.OF.prototype={
l(d){return"crossAxisOffset="+B.t(this.w)+"; "+this.aT7(0)}}
A.au0.prototype={
hO(d){if(!(d.b instanceof A.OF))d.b=new A.OF(!1,null,null)},
saOl(d){var x=this
if(x.cS===d)return
if(B.A(d)!==B.A(x.cS)||d.op(x.cS))x.W()
x.cS=d},
Id(d){var x=d.b
x.toString
x=y.t.a(x).w
x.toString
return x},
bY(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=null,a8=y.z.a(B.m.prototype.gaa.call(a6)),a9=a6.y1
a9.R8=!1
x=a8.d
w=x+a8.z
v=w+a8.Q
u=a6.cS.Sf(a8)
t=u.b
s=t>1e-10?u.a*C.d.bB(w,t):0
r=isFinite(v)?u.aO0(v):a7
if(a6.ao$!=null){q=a6.aEm(s)
a6.E1(q,r!=null?a6.aEo(r):0)}else a6.E1(0,0)
p=u.a1j(s)
if(a6.ao$==null)if(!a6.aaL(s,p.a)){o=u.aEV(a9.gIc())
a6.dy=B.pl(a7,!1,a7,a7,o,0,0,o,a7)
a9.El()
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
for(;k>=s;--k){i=u.a1j(k)
h=i.c
g=a6.aIG(a8.NG(i.d,h,h))
f=g.b
f.toString
t.a(f)
e=i.a
f.a=e
f.w=i.b
if(j==null)j=g
m=Math.max(m,e+h)}if(j==null){h=a6.ao$
h.toString
h.hG(p.aNC(a8))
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
h=B.k(a6).h("ab.1")
f=r!=null
for(;;){if(!(!f||k<=r)){d=!1
break}i=u.a1j(k)
e=i.c
a0=a8.NG(i.d,e,e)
a1=j.b
a1.toString
g=h.a(a1).b3$
if(g!=null){a1=g.b
a1.toString
a1=l.a(a1).b
a1.toString
a1=a1!==k}else a1=!0
if(a1){g=a6.aIE(a0,j)
if(g==null){d=!0
break}}else g.hG(a0)
a1=g.b
a1.toString
t.a(a1)
a2=i.a
a1.a=a2
a1.w=i.b
m=Math.max(m,a2+e);++k
j=g}t=a6.dR$
t.toString
t=t.b
t.toString
t=l.a(t).b
t.toString
a3=d?m:a9.ade(a8,s,t,n,m)
a4=a6.I5(a8,Math.min(x,n),m)
a5=a6.NZ(a8,n,m)
a6.dy=B.pl(a5,a3>a4||x>0||a8.f!==0,a7,a7,a3,a4,0,a3,a7)
if(a3===m)a9.R8=!0
a9.El()}}
A.tb.prototype={
aHj(d){var x=this.w
if(x==null)return null
return x.$1(d instanceof B.Iw?d.a:d)},
Bp(d,e){var x,w,v,u,t,s,r,q,p=null
if(e>=0){u=this.b
u=u!=null&&e>=u}else u=!0
if(u)return p
x=null
try{x=this.a.$2(d,e)}catch(t){w=B.aO(t)
v=B.bL(t)
s=new B.cm(w,v,"widgets library",B.c2("building"),p,!1)
B.dW(s)
x=B.E5(s)}if(x==null)return p
if(x.a!=null){u=x.a
u.toString
r=new B.Iw(u)}else r=p
u=x
x=new B.fO(u,p)
u=x
q=this.r.$2(u,e)
if(q!=null)x=new B.Xo(q,x,p)
u=x
x=new B.Jh(new B.Rr(u,p),p)
return new B.mk(x,r)},
gIH(){return this.b},
ajm(d){return!0}}
A.ar5.prototype={
v2(d){return new A.ar5(this.tQ(d))},
gaaU(){return!1},
gv1(){return!1}}
A.WT.prototype={
aE9(d){return A.clN(this.x1,this.to)}}
A.aw_.prototype={
b2(d){var x=new A.au0(this.f,y.v.a(d),B.x(y.e,y.g),0,null,null,B.ap(y.d))
x.bf()
return x},
bc(d,e){e.saOl(this.f)},
adc(d,e,f,g,h){var x,w
this.aT8(d,e,f,g,h)
x=this.f.Sf(d)
w=this.d.gIH()
w.toString
w=x.aEV(w)
return w}}
var z=a.updateTypes([]);(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.J,[A.bsu,A.bsv,A.aw0])
w(A.a2g,A.bsv)
w(A.H7,A.aw0)
w(A.OF,B.j5)
w(A.au0,B.t0)
w(A.tb,B.avX)
w(A.ar5,B.y3)
w(A.WT,B.Tx)
w(A.aw_,B.qC)})()
B.li(b.typeUniverse,JSON.parse('{"OF":{"j5":[],"yb":[],"fy":["o"],"rI":[],"ep":[]},"au0":{"t0":[],"fa":[],"ab":["o","j5"],"m":[],"ax":[],"ab.1":"j5","ab.0":"o"},"WT":{"a9":[],"d":[]},"aw_":{"qC":[],"aD":[],"d":[]}}'))
var y={d:B.ad("hx"),x:B.ad("l<h>"),g:B.ad("o"),z:B.ad("tc"),t:B.ad("OF"),v:B.ad("BI"),c:B.ad("j5"),e:B.ad("n")};(function constants(){D.kQ=new B.aa(16,12,16,12)
D.d4=new A.ar5(null)})()};
(a=>{a["+nvaSHsaWM4ubvsALX/KTMAzpac="]=a.current})($__dart_deferred_initializers__);