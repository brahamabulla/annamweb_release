((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={bwz:function bwz(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},bwA:function bwA(){},a3E:function a3E(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},axa:function axa(){},HL:function HL(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},PO:function PO(d,e,f){var _=this
_.b=_.w=null
_.c=!1
_.Jx$=d
_.fc$=e
_.b6$=f
_.a=null},avf:function avf(d,e,f,g,h,i,j){var _=this
_.cW=d
_.y1=e
_.y2=f
_.bC$=g
_.ar$=h
_.dT$=i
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
_.dx=$},asl:function asl(d){this.a=d},
FE(d,e,f,g,h,i,j,k,l,m,n){var x,w=null
if(k==null){if(l!==!0)x=l==null&&e==null&&m===C.X
else x=!0
x=x?C.im:w}else x=k
return new B.Nb(h,new B.tm(f,g,!0,!0,!0,B.JH(),w),j,m,!1,e,l,x,w,n,w,0,d,w,g,C.lT,C.M,w,w,C.K,C.bg,i)},
Yf(d,e,f,g,h,i,j,k){var x,w=null
if(j==null){x=d==null
x=x?C.im:w}else x=j
return new A.Ye(f,new B.tm(g,h,!0,!0,!0,B.JH(),w),i,C.X,!1,d,w,x,w,k,w,0,w,w,h,C.lT,e,w,w,C.K,C.bg,w)},
Ye:function Ye(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,a0){var _=this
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
cry(d,e){return new A.ax9(e,d,null)},
ax9:function ax9(d,e,f){this.f=d
this.d=e
this.a=f}},D
B=c[0]
C=c[2]
A=a.updateHolder(c[21],A)
D=c[39]
A.bwz.prototype={
aPA(d){var x=this.c
return d.Ou(this.d,x,x)},
k(d){var x=this
return"SliverGridGeometry("+C.b.dS(B.b(["scrollOffset: "+B.r(x.a),"crossAxisOffset: "+B.r(x.b),"mainAxisExtent: "+B.r(x.c),"crossAxisExtent: "+B.r(x.d)],y.x),", ")+")"}}
A.bwA.prototype={}
A.a3E.prototype={
aQ_(d){var x=this.b
if(x>0)return Math.max(0,this.a*C.d.fG(d/x)-1)
return 0},
bd2(d){var x,w,v=this
if(v.f){x=v.c
w=v.e
return v.a*x-d-w-(x-w)}return d},
a2k(d){var x=this,w=x.a,v=C.c.ad(d,w)
return new A.bwz(C.c.bD(d,w)*x.b,x.bd2(v*x.c),x.d,x.e)},
aGy(d){var x
if(d===0)return 0
x=this.b
return x*(C.c.bD(d-1,this.a)+1)-(x-this.d)}}
A.axa.prototype={}
A.HL.prototype={
T2(d){var x=this,w=x.c,v=x.a,u=Math.max(0,d.w-w*(v-1))/v,t=x.e
if(t==null)t=u/x.d
return new A.a3E(v,t+x.b,u+w,t,u,B.os(d.x))},
oE(d){var x=this
return d.a!==x.a||d.b!==x.b||d.c!==x.c||d.d!==x.d||d.e!=x.e}}
A.PO.prototype={
k(d){return"crossAxisOffset="+B.r(this.w)+"; "+this.aVd(0)}}
A.avf.prototype={
hU(d){if(!(d.b instanceof A.PO))d.b=new A.PO(!1,null,null)},
saQm(d){var x=this
if(x.cW===d)return
if(B.y(d)!==B.y(x.cW)||d.oE(x.cW))x.X()
x.cW=d},
IU(d){var x=d.b
x.toString
x=y.t.a(x).w
x.toString
return x},
bZ(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=null,a8=y.z.a(B.n.prototype.gaa.call(a6)),a9=a6.y1
a9.R8=!1
x=a8.d
w=x+a8.z
v=w+a8.Q
u=a6.cW.T2(a8)
t=u.b
s=t>1e-10?u.a*C.d.bD(w,t):0
r=isFinite(v)?u.aQ_(v):a7
if(a6.ar$!=null){q=a6.aG0(s)
a6.EC(q,r!=null?a6.aG2(r):0)}else a6.EC(0,0)
p=u.a2k(s)
if(a6.ar$==null)if(!a6.abS(s,p.a)){o=u.aGy(a9.gIT())
a6.dy=B.pq(a7,!1,a7,a7,o,0,0,o,a7)
a9.EX()
return}n=p.a
m=n+p.c
t=a6.ar$
t.toString
t=t.b
t.toString
l=y.c
t=l.a(t).b
t.toString
k=t-1
t=y.t
j=a7
for(;k>=s;--k){i=u.a2k(k)
h=i.c
g=a6.aKo(a8.Ou(i.d,h,h))
f=g.b
f.toString
t.a(f)
e=i.a
f.a=e
f.w=i.b
if(j==null)j=g
m=Math.max(m,e+h)}if(j==null){h=a6.ar$
h.toString
h.hP(p.aPA(a8))
j=a6.ar$
h=j.b
h.toString
t.a(h)
h.a=n
h.w=p.b}h=j.b
h.toString
h=l.a(h).b
h.toString
k=h+1
h=B.j(a6).i("af.1")
f=r!=null
for(;;){if(!(!f||k<=r)){d=!1
break}i=u.a2k(k)
e=i.c
a0=a8.Ou(i.d,e,e)
a1=j.b
a1.toString
g=h.a(a1).b6$
if(g!=null){a1=g.b
a1.toString
a1=l.a(a1).b
a1.toString
a1=a1!==k}else a1=!0
if(a1){g=a6.aKm(a0,j)
if(g==null){d=!0
break}}else g.hP(a0)
a1=g.b
a1.toString
t.a(a1)
a2=i.a
a1.a=a2
a1.w=i.b
m=Math.max(m,a2+e);++k
j=g}t=a6.dT$
t.toString
t=t.b
t.toString
t=l.a(t).b
t.toString
a3=d?m:a9.aet(a8,s,t,n,m)
a4=a6.IM(a8,Math.min(x,n),m)
a5=a6.OO(a8,n,m)
a6.dy=B.pq(a5,a3>a4||x>0||a8.f!==0,a7,a7,a3,a4,0,a3,a7)
if(a3===m)a9.R8=!0
a9.EX()}}
A.asl.prototype={
vC(d){return new A.asl(this.uh(d))},
gac1(){return!1},
gvB(){return!1}}
A.Ye.prototype={
aFN(d){return A.cry(this.x1,this.to)}}
A.ax9.prototype={
b2(d){var x=new A.avf(this.f,y.v.a(d),B.x(y.e,y.g),0,null,null,B.at(y.d))
x.bf()
return x},
bb(d,e){e.saQm(this.f)},
aes(d,e,f,g,h){var x,w
this.aVe(d,e,f,g,h)
x=this.f.T2(d)
w=this.d.gJp()
w.toString
w=x.aGy(w)
return w}}
var z=a.updateTypes([]);(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.J,[A.bwz,A.bwA,A.axa])
w(A.a3E,A.bwA)
w(A.HL,A.axa)
w(A.PO,B.j6)
w(A.avf,B.ta)
w(A.asl,B.yx)
w(A.Ye,B.UL)
w(A.ax9,B.qI)})()
B.iQ(b.typeUniverse,JSON.parse('{"PO":{"j6":[],"yF":[],"fC":["p"],"rL":[],"el":[]},"avf":{"ta":[],"f9":[],"af":["p","j6"],"n":[],"ay":[],"af.1":"j6","af.0":"p"},"Ye":{"a8":[],"d":[]},"ax9":{"qI":[],"aE":[],"d":[]}}'))
var y={d:B.aa("ij"),x:B.aa("m<h>"),g:B.aa("p"),z:B.aa("tn"),t:B.aa("PO"),v:B.aa("Ch"),c:B.aa("j6"),e:B.aa("o")};(function constants(){D.l8=new B.a7(16,12,16,12)
D.de=new A.asl(null)})()};
(a=>{a["O/IceOXa3qFYgYazOmvknyRN93o="]=a.current})($__dart_deferred_initializers__);