Console.Clear();

string palavra, letra;

Console.WriteLine("--- Forca ---");

Console.Write("Digite a palavra secreta: ");

palavra = Console.ReadLine();

Console.Write("Digite uma letra: ");

letra = Console.ReadLine();

Console.WriteLine();

Console.WriteLine((palavra.IndexOf(letra) >= 0) ? $"A letra {letra} existe na palavra secreta => True" : $"A letra {letra} existe na palavra secreta => False");