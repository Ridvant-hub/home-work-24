/*
 * #1
 * Сума елементів масиву через reduce
*/
function sumArray(numbers) {
  return numbers.reduce((acc, num) => acc + num, 0)
}

// Використання функції
// const exampleArray = [1, 2, 3, 4, 5]
// const sum = sumArray(exampleArray)
// console.log('Сума елементів масиву:', sum) // 15


/*
 * #2
 * Подвоєння елементів масиву через map
*/
function doubleArrayElements(numbers) {
  return numbers.map(num => num * 2)
}

// Використання функції
// const exampleArray = [1, 2, 3, 4, 5]
// const doubledArray = doubleArrayElements(exampleArray)
// console.log('Подвоєні елементи масиву:', doubledArray) // [2, 4, 6, 8, 10]


/*
 * #3
 * SkillsManager
*/
class SkillsManager {
  constructor() {
    this.skills = []
  }

  addSkill(skill) {
    if (typeof skill === 'string' && skill.trim().length >= 2) {
      this.skills.push(skill.trim())
      return skill.trim()
    }
    return null
  }

  getAllSkills() {
    return this.skills
  }
}

// const skillsManager = new SkillsManager()
// console.log(skillsManager.addSkill('JavaScript')) // "JavaScript"
// console.log(skillsManager.addSkill('C')) // null
// console.log(skillsManager.addSkill('CSS')) // "CSS"
// console.log(skillsManager.getAllSkills()) // ["JavaScript", "CSS"]


/*
 * #4
 * DateCalculator — функція-конструктор
*/
function DateCalculator(initialDate) {
  this.date = new Date(initialDate)

  this.addDays = function(days) {
    this.date.setDate(this.date.getDate() + days)
  }

  this.subtractDays = function(days) {
    this.date.setDate(this.date.getDate() - days)
  }

  this.getResult = function() {
    return this.date.toISOString().split('T')[0] // "YYYY-MM-DD"
  }
}

// Демонстрація використання
// const dateCalculator = new DateCalculator('2023-01-01')
// dateCalculator.addDays(5)
// console.log(dateCalculator.getResult()) // "2023-01-06"
// dateCalculator.subtractDays(3)
// console.log(dateCalculator.getResult()) // "2023-01-03"


// Експорт
export { doubleArrayElements, sumArray, SkillsManager, DateCalculator }
