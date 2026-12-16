const {quilt,loom}=require('./math.js'),a=require('node:assert/strict')
const q=x=>quilt(x.map(String))
a.deepEqual(q([60,80,4,42,.5]),{width:68,length:88,covered:83,count:2,yards:5})
a.equal(q([75,80,4,42,.5]).count,2)
a.equal(q([76,80,4,42,.5]).count,3)
a.equal(q([42,36,0,42,.5]).yards,1)
a.throws(()=>q([42,36,0,1,.5]))
a.throws(()=>q(['<img>',36,0,42,.5]))
a.deepEqual(loom(['1,2,3,4,3,2','122','4']).counts,[21,41,40,20])
for(let i=1;i<=500;i++){
 const expected=[0,0,0,0]
 for(let j=0;j<i;j++)expected[[0,1,2,3,2,1][j%6]]++
 a.deepEqual(loom(['1,2,3,4,3,2',String(i),'4']).counts,expected)
}
a.throws(()=>loom(['1,3','20','2']))
a.throws(()=>loom(['1,,2','5','2']))
console.log('Examples, invalid inputs and 500 threading checks passed')
