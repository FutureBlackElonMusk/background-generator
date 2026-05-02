// #3) Get the below object to go from:
let obj = {
  my: 'name',
  is: 'Rudolf',
  the: 'raindeer'
}
// to this:
'my name is Rudolf the raindeer'


let newObj = Object.entries(obj).map(i => {
  return i[0] + " " +  i[1];
})