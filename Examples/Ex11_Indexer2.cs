namespace Lab6.Examples;

public class Gradebook
{
    private readonly Dictionary<string, int> scores = new();

    // string төрлийн индекс
    public int this[string name]
    {
        get => scores.TryGetValue(name, out var s) ? s : -1;
        set => scores[name] = value;
    }
}

public class Matrix
{
    private readonly double[,] data;
    public Matrix(int rows, int cols) => data = new double[rows, cols];
    public int Rows => data.GetLength(0);
    public int Cols => data.GetLength(1);

    // 2 хэмжээст индексатор
    public double this[int r, int c]
    {
        get => data[r, c];
        set => data[r, c] = value;
    }
}

public static class Ex11_Indexer2
{
    public static void Run()
    {
        var g = new Gradebook();
        g["Бат"] = 92;
        g["Сараа"] = 85;
        Console.WriteLine($"Бат: {g["Бат"]}, Сараа: {g["Сараа"]}, Дорж: {g["Дорж"]} (байхгүй)");

        var m = new Matrix(3, 3);
        for (int i = 0; i < m.Rows; i++)
            for (int j = 0; j < m.Cols; j++)
                m[i, j] = (i + 1) * (j + 1);

        Console.WriteLine("Үржвэрийн матриц:");
        for (int i = 0; i < m.Rows; i++)
        {
            for (int j = 0; j < m.Cols; j++) Console.Write($"{m[i, j],4}");
            Console.WriteLine();
        }
    }
}
