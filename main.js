class LottoGenerator extends HTMLElement {
    constructor() {
        super();
        const shadow = this.attachShadow({ mode: 'open' });

        const wrapper = document.createElement('div');
        wrapper.setAttribute('class', 'lotto-wrapper');

        const button = document.createElement('button');
        button.textContent = 'Generate Numbers';
        button.addEventListener('click', () => this.generateNumbers());

        const numbersContainer = document.createElement('div');
        numbersContainer.setAttribute('class', 'numbers-container');

        const style = document.createElement('style');
        style.textContent = `
            .lotto-wrapper {
                display: flex;
                flex-direction: column;
                align-items: center;
            }

            button {
                padding: 15px 30px;
                border: none;
                border-radius: 8px;
                background-color: #4CAF50;
                color: white;
                font-size: 1.2em;
                cursor: pointer;
                box-shadow: 0 4px 8px rgba(0,0,0,0.2), 0 6px 20px rgba(0,0,0,0.19);
                transition: transform 0.2s;
            }

            button:hover {
                transform: scale(1.05);
            }

            .numbers-container {
                display: flex;
                justify-content: center;
                margin-top: 20px;
            }

            .number-ball {
                width: 50px;
                height: 50px;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 1.5em;
                color: white;
                margin: 0 5px;
                box-shadow: 0 2px 4px rgba(0,0,0,0.2);
            }
        `;

        shadow.appendChild(style);
        shadow.appendChild(wrapper);
        wrapper.appendChild(button);
        wrapper.appendChild(numbersContainer);
    }

    generateNumbers() {
        const numbersContainer = this.shadowRoot.querySelector('.numbers-container');
        numbersContainer.innerHTML = '';
        const numbers = new Set();
        while (numbers.size < 6) {
            numbers.add(Math.floor(Math.random() * 45) + 1);
        }

        const sortedNumbers = Array.from(numbers).sort((a, b) => a - b);

        sortedNumbers.forEach(number => {
            const ball = document.createElement('div');
            ball.setAttribute('class', 'number-ball');
            ball.style.backgroundColor = this.getColorForNumber(number);
            ball.textContent = number;
            numbersContainer.appendChild(ball);
        });
    }

    getColorForNumber(number) {
        if (number <= 10) return '#f44336';
        if (number <= 20) return '#ff9800';
        if (number <= 30) return '#ffc107';
        if (number <= 40) return '#4caf50';
        return '#2196f3';
    }
}

customElements.define('lotto-generator', LottoGenerator);