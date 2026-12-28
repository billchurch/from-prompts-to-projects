const lab = JSON.parse(document.getElementById('lab-data').textContent);
const get = id => document.getElementById(id);
let step = 0;

function showStep() {
  const item = lab.steps[step];
  get('position').textContent = item ? `Decision ${step + 1} of ${lab.steps.length}` : 'Try it yourself';
  get('prompt').textContent = item ? item.prompt : lab.finish;
  get('evidence').hidden = !item;
  get('evidence').textContent = item?.artifact ?? '';
  get('feedback').textContent = '';
  get('next').hidden = true;
  const choices = get('choices');
  choices.replaceChildren();
  if (!item) return;
  item.choices.forEach((option, index) => {
    const button = document.createElement('button');
    button.textContent = option.text;
    button.onclick = () => {
      const correct = index === item.correct;
      for (const choice of choices.children) {
        choice.disabled = correct;
        choice.removeAttribute('data-result');
      }
      button.dataset.result = correct ? 'correct' : 'retry';
      get('feedback').textContent = `${correct ? 'Correct.' : 'Try again.'} ${option.feedback}`;
      get('next').hidden = !correct;
      get('next').textContent = step === lab.steps.length - 1 ? 'Your turn' : 'Next decision';
      get('feedback').scrollIntoView({block: 'nearest'});
    };
    choices.append(button);
  });
}

function goTo(index) {
  step = index;
  showStep();
  get('prompt').focus();
  get('position').scrollIntoView({block: 'start'});
}
get('next').onclick = () => goTo(step + 1);
get('reset').onclick = () => goTo(0);
get('intro').textContent = lab.intro;
get('title').textContent = lab.title;
showStep();
