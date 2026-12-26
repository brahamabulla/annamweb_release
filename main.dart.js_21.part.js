((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
cFJ(d,e,f,g,h,i,j,k,l){var x=A.cf0(d,e,f,g,h,i,j,k,l)
if(x==null)return null
return new A.bT(A.Wu(x,k),k,l)},
ccO(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=$.cyi().q3(d)
if(g!=null){x=new B.b_J()
w=g.b
v=w[1]
v.toString
u=A.fB(v,h)
v=w[2]
v.toString
t=A.fB(v,h)
v=w[3]
v.toString
s=A.fB(v,h)
r=x.$1(w[4])
q=x.$1(w[5])
p=x.$1(w[6])
o=new B.b_K().$1(w[7])
n=C.c.aQ(o,1000)
m=w[8]!=null
if(m){l=w[9]
if(l!=null){k=l==="-"?-1:1
v=w[10]
v.toString
j=A.fB(v,h)
q-=k*(x.$1(w[11])+60*j)}}i=B.cFJ(u,t,s,r,q,p,n,o%1000,m)
if(i==null)throw A.f(A.dB("Time out of range",d,h))
return i}else throw A.f(A.dB("Invalid date format",d,h))},
q_(d){var x,w
try{x=B.ccO(d)
return x}catch(w){if(y.b.b(A.aB(w)))return null
else throw w}},
b_J:function b_J(){},
b_K:function b_K(){},
cg2(){var x=A.dn()
return new B.ayr(x,$.ax())},
ayr:function ayr(d,e){var _=this
_.a=d
_.H$=0
_.P$=e
_.ac$=_.a4$=0},
cfi(d){var x=new B.a29($,!0,!1,new A.jX(A.b([],d.i("m<rP<0?>>")),d.i("jX<0?>")),A.x(y.j,y.i),d.i("a29<0>"))
x.la$=null
return x},
a29:function a29(d,e,f,g,h,i){var _=this
_.la$=d
_.Jv$=e
_.Jw$=f
_.me$=g
_.Cf$=h
_.$ti=i}}
A=c[0]
C=c[2]
B=a.updateHolder(c[27],B)
B.ayr.prototype={
rm(d){var x=this.a,w=new A.cS(new Float64Array(16))
if(w.nC(x)===0)A.t(A.b_(x,"other","Matrix cannot be inverted"))
x=new A.dj(new Float64Array(3))
x.jB(d.a,d.b,0)
x=w.wy(x).a
return new A.e(x[0],x[1])}}
B.a29.prototype={
hd(){var x,w
try{x=this.gp()
x=x==null?null:x.hd()
return x}catch(w){if(y.g.b(A.aB(w)))throw A.f(A.a_(this.$ti.c).k(0)+" has not method [toJson]")
else throw w}}}
var z=a.updateTypes([])
B.b_J.prototype={
$1(d){if(d==null)return 0
return A.fB(d,null)},
$S:175}
B.b_K.prototype={
$1(d){var x,w,v
if(d==null)return 0
for(x=d.length,w=0,v=0;v<6;++v){w*=10
if(v<x)w+=d.charCodeAt(v)^48}return w},
$S:175};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.ii,[B.b_J,B.b_K])
w(B.ayr,A.cz)
w(B.a29,A.nl)})()
A.iQ(b.typeUniverse,JSON.parse('{"ayr":{"cz":["cS"],"aA":[]},"a29":{"nl":["1?"],"qB":["1?"],"l9":["1?"],"l3":["1?"],"l3.T":"1?","l9.T":"1?","nl.T":"1?"}}'))
var y={g:A.aa("ch"),b:A.aa("dF"),j:A.aa("jX<@>"),i:A.aa("F<hJ<@>>")};(function lazyInitializers(){var x=a.lazyFinal
x($,"d0D","cyi",()=>A.bi("^([+-]?\\d{4,6})-?(\\d\\d)-?(\\d\\d)(?:[ T](\\d\\d)(?::?(\\d\\d)(?::?(\\d\\d)(?:[.,](\\d+))?)?)?( ?[zZ]| ?([-+])(\\d\\d)(?::?(\\d\\d))?)?)?$",!0,!1))})()};
(a=>{a["CU7YASVJc3dX+TdzrolhYnRIIiM="]=a.current})($__dart_deferred_initializers__);