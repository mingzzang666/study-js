// function add(number1, number2) {
//     return number1 + number2;
// }

// let plus = add;
// let result = plus(1, 3);
// console.log(result);

// let mul = (number1, number2) => {
//     return number1 * number2;
// };

// console.log(mul(3, 7));

// const average = (num1, num2, num3, num4, plus = false) => {
//     return (num1 + num2 + num3 + num4) / 4 + (plus && 10);
// };

// let result2 = average(10, 40, 20, 40, false);
// console.log(result2);

// let random = 0;
// `address${random}`;

// // 상품 정보를 객체로 구성한다.
// // 상품 번호, 상품명, 가격, 재고-1, 재고-2
// // 각 정보를 출력하되, 재고-1과 재고-2는 반복문을 사용해서 출력한다.
// // 재고-1이 실재고이고, 재고-2는 기타재고이다. 단, key값은 동일한 stock이다.
// // 상품 정보에 재고-1을 사용하여 총 가격을 리턴하는 메소드를 선언한다.

// let product = {
//     id: 1,
//     name: "키보드",
//     price: 150000,
//     stock1: 10,
//     stock2: 2,
//     printStock: function () {
//         for (let i = 0; i < 2; i++) {
//             return consol.log(this[`stock${i + 1}`]);
//         }
//     },

//     getTotal: function () {
//         return this.price * this[`stock1`];
//     },
// };

// console.log(product.getTotal());

// 🔹 마법사 객체
// 속성:
// 이름
// 마나
// 마법력
// 기능:
// 마법 공격하기(target):
// 마나가 10 이상일 때만 마법 공격 가능.
// 마나 10을 소비하며, 대상 몬스터의 체력을 마법력만큼 감소시킨다.
// 마나가 부족할 경우 공격하지 않고 "마나가 부족합니다." 출력.

// 🔹 몬스터 객체
// 속성:
// 이름 (string)
// 체력 (number)
// 공격력 (number)
// 생존 여부 (boolean)
// 기능:
// 피해 받기(amount):
// 체력에서 amount만큼 차감.
// 체력이 0 이하가 되면 생존 여부를 false로 설정하고, 이름 속성을 삭제한다.

const wizard = {
    name: "덤블도어",
    number: 120,
};
