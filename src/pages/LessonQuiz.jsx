import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { auth } from '../Firebase/Firebase';

const LESSONS_DATA = {
  1: {
    title: 'Defining Functions',
    level: 'Juda oson',
    questions: [
      {
        prompt: 'Which keyword is used to define a function in Python?',
        file: 'greet.py',
        codeBefore: '',
        codeAfter: ' greet(name):\n  return f"Hello, {name}"',
        options: ['def', 'function', 'func', 'create'],
        answer: 'def',
        explanation: "Python'da funksiya def kalit so'zi bilan e'lon qilinadi.",
      },
      {
        prompt: 'Call the greet function with "Ali".',
        file: 'call_greet.py',
        codeBefore: 'msg = ',
        codeAfter: '\nprint(msg)',
        options: ['greet("Ali")', 'call greet("Ali")', 'greet.run("Ali")', 'greet["Ali"]'],
        answer: 'greet("Ali")',
        explanation: "Funksiya nomi yoniga qavs ichida argument berib chaqiriladi.",
      },
      {
        prompt: 'Complete the function to print "Ready".',
        file: 'ready.py',
        codeBefore: 'def say_ready():\n  ',
        codeAfter: '',
        options: ['print("Ready")', 'echo("Ready")', 'console.log("Ready")', 'return.print("Ready")'],
        answer: 'print("Ready")',
        explanation: "Ekranga chiqarish uchun print() ishlatiladi.",
      },
      {
        prompt: 'What does a function without return give by default?',
        file: 'default_return.py',
        codeBefore: 'def noop():\n  pass\n\nresult = noop()\n# result is ',
        codeAfter: '',
        options: ['None', '0', 'False', 'empty'],
        answer: 'None',
        explanation: "return yozilmasa, funksiya None qaytaradi.",
      },
      {
        prompt: 'Use pass as a placeholder inside an empty function.',
        file: 'todo_fn.py',
        codeBefore: 'def future_feature():\n  ',
        codeAfter: '',
        options: ['pass', 'skip', 'break', 'void'],
        answer: 'pass',
        explanation: "Bo'sh blokni xatosiz qoldirish uchun pass ishlatiladi.",
      },
    ],
  },
  2: {
    title: 'Parameters & Return',
    level: 'Oson',
    questions: [
      {
        prompt: 'Return the sum of two parameters a and b.',
        file: 'add.py',
        codeBefore: 'def add(a, b):\n  ',
        codeAfter: '',
        options: ['return a + b', 'print(a + b)', 'a + b', 'yield a + b'],
        answer: 'return a + b',
        explanation: "Qiymat qaytarish uchun return kalit so'zi ishlatiladi.",
      },
      {
        prompt: 'Set default value "Guest" for name.',
        file: 'default_param.py',
        codeBefore: 'def welcome(',
        codeAfter: '):\n  return name',
        options: ['name="Guest"', 'name: "Guest"', 'default name="Guest"', 'name -> "Guest"'],
        answer: 'name="Guest"',
        explanation: "Parametrga standart qiymat = belgisi bilan beriladi.",
      },
      {
        prompt: 'Call power(2, 3) using keyword arguments.',
        file: 'kwargs.py',
        codeBefore: 'res = power(',
        codeAfter: ')',
        options: ['base=2, exp=3', 'base:2, exp:3', '2 => 3', '[2, 3]'],
        answer: 'base=2, exp=3',
        explanation: "Kalit so'zli argumentlar nom=qiymat ko'rinishida yoziladi.",
      },
      {
        prompt: 'Return two values from a function as a tuple.',
        file: 'min_max.py',
        codeBefore: 'def bounds(a, b):\n  return ',
        codeAfter: '',
        options: ['a, b', '[a, b]', '{a, b}', 'a; b'],
        answer: 'a, b',
        explanation: "Vergul bilan ajratilgan qiymatlar tuple bo'lib qaytadi.",
      },
      {
        prompt: 'Multiply x by 2 and return it.',
        file: 'double.py',
        codeBefore: 'def double(x):\n  return ',
        codeAfter: '',
        options: ['x * 2', 'x ** 2', 'x + 2', 'x / 2'],
        answer: 'x * 2',
        explanation: "2 ga ko'paytirish uchun x * 2 yoziladi.",
      },
    ],
  },
  3: {
    title: 'List Filtering & Modulo',
    level: 'Oson',
    questions: [
      {
        prompt: 'Complete the function to return only even numbers from the list.',
        file: 'filter_evens.py',
        codeBefore: 'def get_even_numbers(nums):\n  evens = []\n  for n in nums:\n    if ',
        codeAfter: ' :\n      evens.append(n)\n  return evens',
        options: ['n % 2 == 0', 'n / 2 == 1', 'n % 2 != 0', 'len(n) == 2'],
        answer: 'n % 2 == 0',
        explanation: "n % 2 == 0 sonni 2 ga bo'lganda qoldiq 0 ekanligini tekshiradi.",
      },
      {
        prompt: 'Print the first item of the list.',
        file: 'first_item.py',
        codeBefore: 'items = ["apple", "banana", "cherry"]\nprint(',
        codeAfter: ')',
        options: ['items[0]', 'items[1]', 'items.first()', 'items[-1]'],
        answer: 'items[0]',
        explanation: "Python'da ro'yxat indeksi 0 dan boshlanadi.",
      },
      {
        prompt: 'Check how many elements are in the list.',
        file: 'list_len.py',
        codeBefore: 'nums = [1, 2, 3, 4]\ncount = ',
        codeAfter: '\nprint(count)',
        options: ['len(nums)', 'nums.length', 'count(nums)', 'size(nums)'],
        answer: 'len(nums)',
        explanation: "len() funksiyasi ro'yxat uzunligini qaytaradi.",
      },
      {
        prompt: 'Add number 10 to the end of the list.',
        file: 'append_num.py',
        codeBefore: 'nums = [2, 4, 6]\n',
        codeAfter: '\nprint(nums)',
        options: ['nums.append(10)', 'nums.add(10)', 'nums.push(10)', 'nums.insert(10)'],
        answer: 'nums.append(10)',
        explanation: "append() metodi elementni ro'yxat oxiriga qo'shadi.",
      },
      {
        prompt: 'Return only odd numbers using modulo.',
        file: 'filter_odds.py',
        codeBefore: 'def is_odd(n):\n  return ',
        codeAfter: '',
        options: ['n % 2 != 0', 'n % 2 == 0', 'n / 2 == 0', 'n * 2 == 1'],
        answer: 'n % 2 != 0',
        explanation: "Qoldiq 0 ga teng bo'lmasa, son toq bo'ladi.",
      },
    ],
  },
  4: {
    title: 'Dictionaries & Keys',
    level: "O'rtacha",
    questions: [
      {
        prompt: "Get the value of the 'name' key safely.",
        file: 'dict_get.py',
        codeBefore: 'user = {"name": "Ali", "age": 18}\nprint(',
        codeAfter: ')',
        options: ['user.get("name")', 'user.name', 'user["age"]', 'user.value("name")'],
        answer: 'user.get("name")',
        explanation: ".get() metodi kalit bo'lmasa xato bermasdan None qaytaradi.",
      },
      {
        prompt: 'Loop through all keys in a dictionary.',
        file: 'dict_keys.py',
        codeBefore: 'scores = {"a": 10, "b": 20}\nfor k in ',
        codeAfter: ':\n  print(k)',
        options: ['scores.keys()', 'scores.index()', 'scores.all()', 'keys(scores)'],
        answer: 'scores.keys()',
        explanation: '.keys() dictionary kalitlarini qaytaradi.',
      },
      {
        prompt: "Update the 'age' value in the dictionary.",
        file: 'dict_update.py',
        codeBefore: 'user = {"name": "Ali", "age": 18}\n',
        codeAfter: '\nprint(user["age"])',
        options: ['user["age"] = 19', 'user.age == 19', 'user.set("age", 19)', 'age = 19'],
        answer: 'user["age"] = 19',
        explanation: "Kalit orqali qiymatni to'g'ridan-to'g'ri yangilash mumkin.",
      },
      {
        prompt: "Check if key 'score' exists in data.",
        file: 'check_key.py',
        codeBefore: 'data = {"score": 100}\nif ',
        codeAfter: ':\n  print("Found")',
        options: ['"score" in data', '"score" has data', 'data.exists("score")', 'score == data'],
        answer: '"score" in data',
        explanation: "'in' operatori kalit borligini tekshiradi.",
      },
      {
        prompt: "Remove the 'temp' key from the dictionary.",
        file: 'remove_key.py',
        codeBefore: 'info = {"id": 1, "temp": True}\n',
        codeAfter: '\nprint(info)',
        options: ['info.pop("temp")', 'info.delete("temp")', 'info.remove("temp")', 'info.cut("temp")'],
        answer: 'info.pop("temp")',
        explanation: ".pop() metodi berilgan kalitni o'chirib, qiymatini qaytaradi.",
      },
    ],
  },
  5: {
    title: 'Unit 3 Mastery Quiz',
    level: 'Qiyin',
    questions: [
      {
        prompt: 'Use list comprehension to square numbers 0..4.',
        file: 'squares.py',
        codeBefore: 'nums = [',
        codeAfter: ']\nprint(nums)',
        options: [
          'x**2 for x in range(5)',
          'x*2 in range(5)',
          'for x in range(5): x**2',
          'range(5) ** 2',
        ],
        answer: 'x**2 for x in range(5)',
        explanation: "List comprehension ixcham ro'yxat yaratish usuli.",
      },
      {
        prompt: 'Filter even numbers using a lambda function.',
        file: 'lambda_filter.py',
        codeBefore: 'nums = [1, 2, 3, 4, 5]\nevens = list(filter(',
        codeAfter: ', nums))',
        options: [
          'lambda x: x % 2 == 0',
          'def x: x % 2 == 0',
          'x => x % 2 == 0',
          'lambda x: x / 2 == 0',
        ],
        answer: 'lambda x: x % 2 == 0',
        explanation: "Python'da anonim funksiya lambda kalit so'zi bilan yoziladi.",
      },
      {
        prompt: 'Reverse a list using slicing.',
        file: 'reverse_slice.py',
        codeBefore: 'arr = [1, 2, 3]\nrev = ',
        codeAfter: '',
        options: ['arr[::-1]', 'arr[-1:]', 'arr[::1]', 'arr[1::-1]'],
        answer: 'arr[::-1]',
        explanation: "Qadamni -1 qilib berish ro'yxatni teskari aylantiradi.",
      },
      {
        prompt: 'Unpack key and value in a dictionary loop.',
        file: 'items_loop.py',
        codeBefore: 'd = {"x": 1, "y": 2}\nfor k, v in ',
        codeAfter: ':\n  print(k, v)',
        options: ['d.items()', 'd.keys()', 'd.values()', 'd.pairs()'],
        answer: 'd.items()',
        explanation: ".items() har bir juftlikni (kalit, qiymat) ko'rinishida beradi.",
      },
      {
        prompt: 'Sort a list of words by their length.',
        file: 'sort_len.py',
        codeBefore: 'words = ["python", "go", "js"]\nres = sorted(words, ',
        codeAfter: ')',
        options: ['key=len', 'sort=len', 'by=len', 'order=len'],
        answer: 'key=len',
        explanation: "sorted() funksiyasida key=len uzunlik bo'yicha saralaydi.",
      },
    ],
  },
};

const LessonQuiz = () => {
  const { lessonId } = useParams();
  const navigate = useNavigate();
  const currentId = Number(lessonId) || 1;
  const lesson = LESSONS_DATA[currentId] || LESSONS_DATA[1];

  const uid = auth.currentUser?.uid || localStorage.getItem('lastAuthUid') || 'default';
  const xpKey = `userXP_${uid}`;
  const unlockedKey = `unlockedLesson_${uid}`;
  const completedKey = `completedLessons_${uid}`;

  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState(null);
  const [checked, setChecked] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const q = lesson.questions[step];
  const isCorrect = selected === q.answer;
  const progressPercent = ((step + (checked ? 1 : 0)) / lesson.questions.length) * 100;

  const handleSelect = (option) => {
    if (checked) return;
    setSelected(option);
  };

  const handleCheck = () => {
    if (!selected) return;
    setChecked(true);
    if (selected === q.answer) {
      setCorrectCount((prev) => prev + 1);
      const savedXp = Number(localStorage.getItem(xpKey) || 0);
      localStorage.setItem(xpKey, String(savedXp + 25));
    }
  };

  const handleNext = () => {
    if (step + 1 < lesson.questions.length) {
      setStep(step + 1);
      setSelected(null);
      setChecked(false);
    } else {
      if (correctCount === lesson.questions.length) {
        const unlocked = Number(localStorage.getItem(unlockedKey) || 1);
        if (currentId >= unlocked && currentId < 5) {
          localStorage.setItem(unlockedKey, String(currentId + 1));
        }

        try {
          const raw = localStorage.getItem(completedKey);
          const list = raw ? JSON.parse(raw) : [];
          if (Array.isArray(list) && !list.includes(currentId)) {
            localStorage.setItem(completedKey, JSON.stringify([...list, currentId]));
          }
        } catch (_) {
          localStorage.setItem(completedKey, JSON.stringify([currentId]));
        }
      }
      setFinished(true);
    }
  };

  if (finished) {
    const passed = correctCount === lesson.questions.length;
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6">
        <div className="max-w-md w-full border rounded-2xl p-8 text-center shadow-sm">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            {passed ? 'Ajoyib! Bosqich yakunlandi!' : "Yana urinib ko'ring"}
          </h2>
          <p className="text-gray-600 mb-4">
            Natija: <span className="font-bold text-gray-900">{correctCount} / 5</span>
          </p>
          <p className="text-sm text-gray-500 mb-6">
            {passed
              ? "5/5 to'g'ri javob! Keyingi bosqich ochildi va XP hisobingizga qo'shildi."
              : "Keyingi bosqichni ochish uchun barcha 5 ta savolga to'g'ri javob berish kerak."}
          </p>
          <button
            onClick={() => navigate('/dashboard')}
            className="w-full py-3 rounded-xl bg-lime-600 hover:bg-lime-700 text-white font-semibold cursor-pointer"
          >
            Dashboardga qaytish
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white flex flex-col justify-between">
      <div className="max-w-3xl w-full mx-auto px-6 pt-6 flex items-center gap-4">
        <button
          onClick={() => navigate('/dashboard')}
          className="text-gray-500 hover:text-gray-800 text-xl font-bold cursor-pointer"
        >
          ✕
        </button>
        <div className="flex-1 h-3 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-lime-500 transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <span className="text-sm font-medium text-gray-600">
          {step + 1} / {lesson.questions.length}
        </span>
        <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-semibold">
          +25 XP
        </span>
      </div>

      <div className="max-w-3xl w-full mx-auto px-6 py-8">
        <p className="text-xs font-bold uppercase tracking-wide text-lime-600 mb-2">
          PYTHON · {lesson.title} ({lesson.level})
        </p>
        <h1 className="text-2xl font-bold text-gray-900 mb-6">{q.prompt}</h1>

        <div className="rounded-xl overflow-hidden bg-[#111827] text-gray-100 shadow-lg mb-6">
          <div className="px-4 py-2 bg-[#1f2937] text-xs text-gray-400 flex justify-between">
            <span>{q.file}</span>
            <span>Python 3.12</span>
          </div>
          <pre className="p-6 text-sm leading-7 font-mono overflow-x-auto">
            <code>
              {q.codeBefore}
              <span className="inline-block min-w-[110px] px-3 py-0.5 mx-1 rounded bg-slate-800 border border-lime-500 text-lime-300 text-center">
                {selected || '______'}
              </span>
              {q.codeAfter}
            </code>
          </pre>
        </div>

        <p className="text-sm text-gray-500 mb-3">Variantlardan birini tanlang:</p>
        <div className="flex flex-wrap gap-3">
          {q.options.map((opt) => (
            <button
              key={opt}
              onClick={() => handleSelect(opt)}
              className={`px-4 py-2 rounded-lg border font-mono text-sm transition cursor-pointer ${
                selected === opt
                  ? 'border-lime-600 bg-lime-50 text-lime-800 font-semibold'
                  : 'border-gray-300 bg-white text-gray-800 hover:bg-gray-50'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>

      <div
        className={`w-full border-t py-5 px-6 ${
          checked
            ? isCorrect
              ? 'bg-lime-100 border-lime-300'
              : 'bg-red-50 border-red-200'
            : 'bg-white border-gray-200'
        }`}
      >
        <div className="max-w-3xl mx-auto flex items-center justify-between gap-4">
          <div>
            {checked ? (
              <>
                <p className={`font-bold ${isCorrect ? 'text-lime-800' : 'text-red-700'}`}>
                  {isCorrect ? 'Correct! +25 XP' : `Noto'g'ri. To'g'ri javob: ${q.answer}`}
                </p>
                <p className="text-sm text-gray-700">{q.explanation}</p>
              </>
            ) : (
              <p className="text-sm text-gray-500">Javobni tanlab Check tugmasini bosing</p>
            )}
          </div>

          {!checked ? (
            <button
              onClick={handleCheck}
              disabled={!selected}
              className={`px-6 py-2.5 rounded-xl font-semibold text-white ${
                selected ? 'bg-lime-600 hover:bg-lime-700 cursor-pointer' : 'bg-gray-300 cursor-not-allowed'
              }`}
            >
              Check
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="px-6 py-2.5 rounded-xl font-semibold text-white bg-lime-600 hover:bg-lime-700 cursor-pointer"
            >
              Continue
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default LessonQuiz;
