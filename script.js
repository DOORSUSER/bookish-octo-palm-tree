const score = 70;

if (score >= 90){
    console.log("ძალიან კარგი")
} else if (score >= 70){
    console.log("კარგი")
} else if (score < 70){
    console.log("დამაკმაყოფილებელი")
}



const btn = document.querySelector("button")

btn.addEventListener("click", () =>{
    btn.style.backgroundColor = "blue"
    btn.style.border = "10px red double"
    btn.style.padding = "20px"
    btn.style.color = "white"
});


const btn1 = document.querySelector(".x15")
const p1 = document.querySelector("p")

let num1 = 1;

btn1.addEventListener("click", () => {
    num1 = num1 * 9222
    console.log(num1)
    p1.textContent = num1
});

const btn2 = document.querySelector(".plus7")
const p2 = document.querySelector(".plusplus7")

let num2 = 0;

btn2.addEventListener("click", () => {
    num2 = num2 + 7
    p2.textContent = num2
})


const btn3 = document.querySelector(".hundred")

let num3 = 100;

btn3.addEventListener("click", () => {
    if (num3 > 0){
        num3 = num3 - 10
    } else {
        num3 = 0
    }
    btn3.textContent = num3
})

function myFunc(){
    const num5 = 10
    console.log(num5)
    console.log("Hello")
    console.log("My name is Adrian")
}

myFunc()

function func1(){
    const num10 = 1000
    console.log(num10)
    console.log("Hey")
    console.log("Function")
}

func1()

function showFullName(){
    console.log("ადრიან")
    console.log("ფრეწუაშვილი")
}

showFullName()

function showNumbers(){
    console.log(1)
    console.log(2)
    console.log(3)
}

showNumbers()



function testFunc(){
    const num7 = 10
    const num8 = 15
    console.log(num7)
    console.log(num8)
    console.log(num7 + num8)
    console.log(num7 * num8)
    console.log(num7 - num8)
    console.log(num7 / num8)
    console.log(num7 % 3)
    console.log(num8 % 4)
}


testFunc()

function showName(name){
    console.log("სახელი არის: ", name)
}

showName("Adrian")
showName("Anri")

function favfruit(fruit){
    console.log("საყვარელი ხილი არის: ", fruit)
}

favfruit("ვაშლი")
favfruit("საზამთრო")

function func10(num11, num12){
    console.log(num11 + num12)
    console.log(num11 - num12)
    console.log(num11 * num12)
    console.log(num11 / num12)

    console.log("---------------")
}

func10(10, 20)
func10(20, 4)
func10(2, 1)






