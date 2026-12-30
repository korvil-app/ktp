// K-ONECTOR:motor:k-tp — carrega o motor aberto da dona sob demanda (pesos no aparelho)
export const MOTOR={"ia": "K-TP", "key": "k-tp", "motor": "PEFT + TRL (LoRA/QLoRA, SFT)", "licenca": "Apache-2.0", "fonte": "huggingface/peft + huggingface/trl", "uso": "treinamento de tudo, modelo de treinamento pronto", "repo_dona": "ktp", "regra": "arquivo do motor SO na dona; outras IAs so comando/link K-ONECTOR, sem duplicar arquivo inteiro", "pesos": "pesos grandes baixam uma vez no aparelho dele, nao pesam no repo"};
export async function carregarMotor(){return MOTOR}
