const number = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

function result(number) {
    let odd = [];
    let even = [];

    for (let n of number) {
        if (n % 2 === 0) {
            even.push(n);
        } else {
            odd.push(n);
        }
    }

    return [odd, even];
}

console.log(result(number));