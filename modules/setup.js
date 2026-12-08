const chalk = require('chalk');
const term = require('terminal-kit').terminal;
term.grabInput();

term.on('key', (name) => {
    if (name === 'CTRL_C') {
        term.grabInput(false);
        term.clear();
        process.exit();
    }
});

const MainColor = '#198576';

function getMiddle(axis, text) {
    const width = term.width;
    const height = term.height;

    if (axis === 'x') {
        return Math.floor((width - text.length) / 2) + 1;
    }

    if (axis === 'y') {
        return Math.floor((height - 1) / 2) + 1;
    }
}

function TopNavBar(process) {
    const width = term.width;
    console.clear()
    term.moveTo(1, 1);
    term(chalk.bgHex(MainColor)(' '.repeat(width)));

    const title = 'Cozo Setup';

    term.moveTo(getMiddle('x', title), 1);
    term(chalk.bgHex(MainColor).white.bold(title));

    term.moveTo(1, 2);
    term(chalk.bgHex(MainColor)(' '.repeat(width)));

    const progress = `[${process}]`;

    term.moveTo(getMiddle('x', progress), 2);
    term(chalk.bgHex(MainColor).white.bold(progress));


}
function Button(text, selected = false, y = getMiddle('y', text)) {
    const label = `  ${text}  `;
    const x = getMiddle('x', label);

    const style = selected
        ? chalk.bgHex(MainColor).white.bold
        : chalk.bgHex('#333333').white;

    term.moveTo(x, y);
    term(style(label));
}

function DrawScreen() {
    TopNavBar('1/5');

    Button('Continue', true);
    Button('Back', false);
}




DrawScreen();
term.on('resize', () => {
    DrawScreen();
});