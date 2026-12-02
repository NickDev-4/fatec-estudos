Console.Clear();
int dia, mes;

string[] adjetivo = { "Endiabrado", "Radioativo", "Endemoniado", "Vermelho", "Possuído", "Macabro", "Sombrio", "Sem Cabeça", "Desconhecido", "Inconsciente", "Oculto", "Esquecido", "Lúgubre", "Invocado", "Caído", "Costurado", "Amaldiçoado", "Anormal", "Perturbado", "Sanguinário", "Tenebroso", "Imortal", "Ressuscitado", "do Pântano", "da Encruzilhada", "do Porão", "do Velho Poço", "sem Perdão", "do Cemitério", "da Meia-Noite", "da Lua Cheia" };

string[] assassinos = {"O Zumbi", "O Assassino", "O Psicopata", "O Alienígena", "O Carniceiro", "O Matador", "O Vampiro", "O Maluco", "O Vingador", "O Monstro", "O Bruxo", "O Demônio"};

Console.WriteLine("--- Noite de Terror ---");

Console.Write("Digite o dia do seu nascimento: ");
dia = int.Parse(Console.ReadLine());

Console.Write("Digite mês do seu nascimento: ");
mes = int.Parse(Console.ReadLine());

if (dia < 1 || dia > 31 || mes < 1 || mes > 12)
{
    Console.WriteLine("Data inválida, insira um dia entre 1 e 31 e um mês entre 1 e 12.");
    return;
}

string diaSelecionado = adjetivo[dia - 1];
string mesSelecionado = assassinos[mes - 1];

Console.WriteLine("Fuja! Lá vem {0} {1}!", mesSelecionado, diaSelecionado);