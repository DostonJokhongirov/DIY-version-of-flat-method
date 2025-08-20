const array = [23, [453, 234], 44, [222, 1, [3, [4]]]];
const newArr = []

for (let i = 0; i < array.length; i++) {
    if (Array.isArray(array[i])) {
        handleArray(array[i], newArr)
    } else newArr.push(array[i])
}

function handleArray(arr, newArr) {
    for (let i = 0; i < arr.length; i++) {
        if (Array.isArray(arr[i])) {
            handleArray(arr[i], newArr)
        } else newArr.push(arr[i])
    }
}

console.log(newArr);