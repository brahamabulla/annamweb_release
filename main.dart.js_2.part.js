((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
caK(d,e){var x
switch(e.a){case 0:x=d
break
case 1:x=new A.w(d.b,d.a)
break
default:x=null}return x},
cnd(d,e,f){var x
switch(f.a){case 0:x=e
break
case 1:x=e.gZp()
break
default:x=null}return x.cR(d)},
byY(d,e){return new A.w(d.a+e.a,Math.max(d.b,e.b))},
cGg(d,e,f,g,h,i,j,k,l){var x=new B.NW(g,d,j,h,i,f,k,l,e,A.ap(y.h),0,null,null,new A.aW(),A.ap(y.d))
x.bf()
x.a5(0,null)
return x},
cGh(d){return d.gu(0)},
cGi(d,e){var x=e.b
x.toString
y.e.a(x).a=d},
C1:function C1(d,e){this.a=d
this.b=e},
a4c:function a4c(d,e){this.a=d
this.b=e},
a9L:function a9L(d,e){this.a=d
this.b=1
this.c=e},
nt:function nt(d,e,f){this.fa$=d
this.b3$=e
this.a=f},
NW:function NW(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r){var _=this
_.t=d
_.T=e
_.X=f
_.a1=g
_.a_=h
_.a0=i
_.a6=j
_.H=k
_.P=l
_.a3=!1
_.ac=m
_.bA$=n
_.ao$=o
_.dR$=p
_.dy=q
_.b=_.fy=null
_.c=0
_.y=_.d=null
_.z=!0
_.Q=null
_.as=!1
_.at=null
_.ay=$
_.ch=r
_.CW=!1
_.cx=$
_.cy=!0
_.db=!1
_.dx=$},
bk7:function bk7(d,e,f){this.a=d
this.b=e
this.c=f},
bk8:function bk8(d){this.a=d},
aKT:function aKT(){},
aKU:function aKU(){},
mG(d,e,f,g,h,i,j){return new B.Py(g,d,j,h,i,f,e,null)},
Py:function Py(d,e,f,g,h,i,j,k){var _=this
_.e=d
_.f=e
_.r=f
_.w=g
_.x=h
_.y=i
_.c=j
_.a=k}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[21],B)
C=c[24]
B.C1.prototype={
K(){return"WrapAlignment."+this.b},
Uy(d,e,f,g){var x,w,v=this
A:{if(C.bm===v){x=new A.aK(g?d:0,e)
break A}if(C.aX0===v){x=C.bm.Uy(d,e,f,!g)
break A}w=C.qx===v
if(w&&f<2){x=C.bm.Uy(d,e,f,g)
break A}if(C.adG===v){x=new A.aK(d/2,e)
break A}if(w){x=new A.aK(0,d/(f-1)+e)
break A}if(C.aX1===v){x=d/f
x=new A.aK(x/2,x+e)
break A}if(C.aX2===v){x=d/(f+1)
x=new A.aK(x,x+e)
break A}x=null}return x}}
B.a4c.prototype={
K(){return"WrapCrossAlignment."+this.b},
gb8E(){switch(this.a){case 0:var x=C.aX3
break
case 1:x=C.hY
break
case 2:x=C.hZ
break
default:x=null}return x},
gaYP(){switch(this.a){case 0:var x=0
break
case 1:x=1
break
case 2:x=0.5
break
default:x=null}return x}}
B.a9L.prototype={
bN3(d,e,f,g,h){var x=this,w=x.a
if(w.a+e.a+g-h>1e-10)return new B.a9L(e,d)
else{x.a=B.byY(w,B.byY(e,new A.w(g,0)));++x.b
if(f)x.c=d
return null}}}
B.nt.prototype={}
B.NW.prototype={
sYM(d,e){if(this.t===e)return
this.t=e
this.W()},
sj9(d){if(this.T===d)return
this.T=d
this.W()},
sKR(d,e){if(this.X===e)return
this.X=e
this.W()},
sbMv(d){if(this.a1===d)return
this.a1=d
this.W()},
sbMw(d){if(this.a_===d)return
this.a_=d
this.W()},
sbCo(d){if(this.a0===d)return
this.a0=d
this.W()},
hO(d){if(!(d.b instanceof B.nt))d.b=new B.nt(null,null,D.j)},
cY(d){var x,w,v,u,t,s=this
switch(s.t.a){case 0:x=s.ao$
for(w=A.k(s).h("ab.1"),v=0;x!=null;){u=x.gdM()
t=D.bb.ji(x.dy,1/0,u)
v=Math.max(v,t)
u=x.b
u.toString
x=w.a(u).b3$}return v
case 1:return s.aQ(D.a6,new A.a7(0,1/0,0,d),s.gei()).a}},
cW(d){var x,w,v,u,t,s=this
switch(s.t.a){case 0:x=s.ao$
for(w=A.k(s).h("ab.1"),v=0;x!=null;){u=x.gda()
t=D.aT.ji(x.dy,1/0,u)
v+=t
u=x.b
u.toString
x=w.a(u).b3$}return v
case 1:return s.aQ(D.a6,new A.a7(0,1/0,0,d),s.gei()).a}},
cX(d){var x,w,v,u,t,s=this
switch(s.t.a){case 0:return s.aQ(D.a6,new A.a7(0,d,0,1/0),s.gei()).b
case 1:x=s.ao$
for(w=A.k(s).h("ab.1"),v=0;x!=null;){u=x.gdL()
t=D.bc.ji(x.dy,1/0,u)
v=Math.max(v,t)
u=x.b
u.toString
x=w.a(u).b3$}return v}},
d8(d){var x,w,v,u,t,s=this
switch(s.t.a){case 0:return s.aQ(D.a6,new A.a7(0,d,0,1/0),s.gei()).b
case 1:x=s.ao$
for(w=A.k(s).h("ab.1"),v=0;x!=null;){u=x.ge8()
t=D.by.ji(x.dy,1/0,u)
v+=t
u=x.b
u.toString
x=w.a(u).b3$}return v}},
l6(d){return this.YE(d)},
baq(d){var x
switch(this.t.a){case 0:x=d.a
break
case 1:x=d.b
break
default:x=null}return x},
b9O(d){var x
switch(this.t.a){case 0:x=d.b
break
case 1:x=d.a
break
default:x=null}return x},
baw(d,e){var x
switch(this.t.a){case 0:x=new A.e(d,e)
break
case 1:x=new A.e(e,d)
break
default:x=null}return x},
gamp(){var x,w=this.a6
switch((w==null?D.q:w).a){case 1:w=!1
break
case 0:w=!0
break
default:w=null}switch(this.H.a){case 1:x=!1
break
case 0:x=!0
break
default:x=null}switch(this.t.a){case 0:w=new A.aK(w,x)
break
case 1:w=new A.aK(x,w)
break
default:w=null}return w},
fS(d,e){var x,w,v,u,t,s,r,q=this,p=null,o={}
if(q.ao$==null)return p
switch(q.t.a){case 0:x=new A.a7(0,d.b,0,1/0)
break
case 1:x=new A.a7(0,1/0,0,d.d)
break
default:x=p}w=q.aoU(d,A.hI())
v=w.a
u=p
t=w.b
u=t
s=v
r=B.cnd(s,d,q.t)
o.a=null
q.ax5(u,s,r,new B.bk7(o,x,e),new B.bk8(x))
return o.a},
eO(d){return this.bxQ(d)},
bxQ(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null
switch(i.t.a){case 0:x=d.b
x=new A.aK(new A.a7(0,x,0,1/0),x)
break
case 1:x=d.d
x=new A.aK(new A.a7(0,1/0,0,x),x)
break
default:x=h}w=x.a
v=h
u=x.b
v=u
t=w
s=i.ao$
for(x=A.k(i).h("ab.1"),r=0,q=0,p=0,o=0,n=0;s!=null;){m=A.cfY(s,t)
l=i.baq(m)
k=i.b9O(m)
if(n>0&&p+l+i.X>v){r=Math.max(r,p)
q+=o+i.a_
p=0
o=0
n=0}p+=l
o=Math.max(o,k)
if(n>0)p+=i.X;++n
j=s.b
j.toString
s=x.a(j).b3$}q+=o
r=Math.max(r,p)
switch(i.t.a){case 0:x=new A.w(r,q)
break
case 1:x=new A.w(q,r)
break
default:x=h}return d.cR(x)},
bY(){var x,w,v,u,t,s,r,q,p=this,o=y.a.a(A.m.prototype.gaa.call(p))
if(p.ao$==null){p.fy=new A.w(A.C(0,o.a,o.b),A.C(0,o.c,o.d))
p.a3=!1
return}x=p.aoU(o,A.m1())
w=x.a
v=null
u=x.b
v=u
t=w
s=p.t
r=B.cnd(t,o,s)
p.fy=B.caK(r,s)
s=r.a-t.a
q=r.b-t.b
p.a3=s<0||q<0
p.ax5(v,new A.w(s,q),r,B.cTs(),B.cTr())},
aoU(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f="Pattern matching error"
switch(h.t.a){case 0:x=d.b
x=new A.aK(new A.a7(0,x,0,1/0),x)
break
case 1:x=d.d
x=new A.aK(new A.a7(0,1/0,0,x),x)
break
default:x=g}w=x.a
v=g
u=x.b
v=u
t=w
s=h.gamp().a
r=s
q=h.X
p=A.b([],y.l)
o=h.ao$
x=A.k(h).h("ab.1")
n=g
m=D.Q
while(o!=null){l=B.caK(e.$2(o,t),h.t)
k=n==null
j=k?new B.a9L(l,o):n.bN3(o,l,r,q,v)
if(j!=null){p.push(j)
if(k)k=g
else{k=n.a
l=new A.w(k.b,k.a)
k=l}if(k==null)k=D.Q
l=new A.w(m.a+k.a,Math.max(m.b,k.b))
m=l
n=j}k=o.b
k.toString
o=x.a(k).b3$}x=h.a_
k=p.length
i=n.a
m=B.byY(m,B.byY(new A.w(x*(k-1),0),new A.w(i.b,i.a)))
return new A.aK(new A.w(m.b,m.a),p)},
ax5(b1,b2,b3,b4,b5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=this,a4=null,a5=a3.X,a6=Math.max(0,b2.b),a7=a3.gamp(),a8=a7.a,a9=a4,b0=a7.b
a9=b0
x=a3.a0
if(a9)x=x.gb8E()
w=a3.a1.Uy(a6,a3.a_,b1.length,a9)
v=w.a
u=a4
t=w.b
u=t
s=a8?a3.gDY():a3.gBr()
for(r=J.bJ(a9?new A.cD(b1,A.a1(b1).h("cD<1>")):b1),q=b3.a,p=v;r.E();){o=r.gaj(r)
n=o.a
m=n.b
l=o.b
k=Math.max(0,q-n.a)
j=a3.T.Uy(k,a5,l,a8)
i=j.a
h=a4
g=j.b
h=g
f=o.c
e=l
d=i
for(;;){if(!(f!=null&&e>0))break
a0=B.caK(b5.$1(f),a3.t)
a1=a4
a2=a0.b
a1=a2
b4.$2(a3.baw(d,p+x.gaYP()*(m-a1)),f)
d+=a0.a+h
f=s.$1(f);--e}p+=m+u}},
fq(d,e){return this.Iy(d,e)},
aD(d,e){var x,w=this,v=w.a3&&w.P!==D.p,u=w.ac
if(v){v=w.cx
v===$&&A.a()
x=w.gu(0)
u.scc(0,d.us(v,e,new A.q(0,0,0+x.a,0+x.b),w.gaFZ(),w.P,u.a))}else{u.scc(0,null)
w.qB(d,e)}},
k(){this.ac.scc(0,null)
this.iR()}}
B.aKT.prototype={
b7(d){var x,w,v
this.ha(d)
x=this.ao$
for(w=y.e;x!=null;){x.b7(d)
v=x.b
v.toString
x=w.a(v).b3$}},
b1(d){var x,w,v
this.h3(0)
x=this.ao$
for(w=y.e;x!=null;){x.b1(0)
v=x.b
v.toString
x=w.a(v).b3$}}}
B.aKU.prototype={}
B.Py.prototype={
b2(d){var x=this,w=A.e4(d)
return B.cGg(x.f,D.p,x.y,x.e,x.w,x.x,x.r,w,D.C)},
bc(d,e){var x,w=this
e.sYM(0,w.e)
e.sj9(w.f)
e.sKR(0,w.r)
e.sbMv(w.w)
e.sbMw(w.x)
e.sbCo(w.y)
x=A.e4(d)
if(e.a6!=x){e.a6=x
e.W()}if(e.H!==D.C){e.H=D.C
e.W()}if(D.p!==e.P){e.P=D.p
e.av()
e.ef()}}}
var z=a.updateTypes(["G(G)","w(o)","~(e,o)"])
B.bk7.prototype={
$2(d,e){var x=this.a
x.a=A.Df(x.a,A.wr(e.hK(this.b,this.c),d.b))},
$S:924}
B.bk8.prototype={
$1(d){return d.aQ(D.a6,this.a,d.gei())},
$S:925};(function installTearOffs(){var x=a._static_1,w=a._static_2,v=a._instance_1u
x(B,"cTr","cGh",1)
w(B,"cTs","cGi",2)
var u
v(u=B.NW.prototype,"gdM","cY",0)
v(u,"gda","cW",0)
v(u,"gdL","cX",0)
v(u,"ge8","d8",0)})();(function inheritance(){var x=a.mixinHard,w=a.mixin,v=a.inheritMany,u=a.inherit
v(A.yC,[B.C1,B.a4c])
u(B.a9L,A.J)
u(B.nt,A.iX)
u(B.aKT,A.o)
u(B.aKU,B.aKT)
u(B.NW,B.aKU)
u(B.bk7,A.mT)
u(B.bk8,A.it)
u(B.Py,A.dJ)
x(B.aKT,A.ab)
w(B.aKU,A.bT)})()
A.li(b.typeUniverse,JSON.parse('{"nt":{"iX":["o"],"fT":[],"fy":["o"],"ep":[]},"NW":{"bT":["o","nt"],"o":[],"ab":["o","nt"],"m":[],"ax":[],"ab.1":"nt","bT.1":"nt","bT.0":"o","ab.0":"o"},"Py":{"dJ":[],"aD":[],"d":[]}}'))
var y={a:A.ad("a7"),h:A.ad("ud"),d:A.ad("hx"),l:A.ad("l<a9L>"),e:A.ad("nt")};(function constants(){C.lX=new A.Jp(!0,null)
C.eK=new A.aJ(6,null,null,null)
C.bm=new B.C1(0,"start")
C.aX0=new B.C1(1,"end")
C.adG=new B.C1(2,"center")
C.qx=new B.C1(3,"spaceBetween")
C.aX1=new B.C1(4,"spaceAround")
C.aX2=new B.C1(5,"spaceEvenly")
C.hY=new B.a4c(0,"start")
C.aX3=new B.a4c(1,"end")
C.hZ=new B.a4c(2,"center")})()};
(a=>{a["l0SnkfPzkCByxSXR07vd3cbKqdg="]=a.current})($__dart_deferred_initializers__);