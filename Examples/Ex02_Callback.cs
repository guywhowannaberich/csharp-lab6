namespace Lab6.Examples;

public delegate int Transformer(int x);

public static class Ex02_Callback
{
    // Функцийг параметр болгон авч массивын элемент бүрт хэрэглэнэ
    static int[] Map(int[] values, Transformer f)
    {
        var result = new int[values.Length];
        for (int i = 0; i < values.Length; i++)
            result[i] = f(values[i]);
        return result;
    }

    static int Square(int x) => x * x;
    static int Negate(int x) => -x;

    public static void Run()
    {
        int[] data = { 1, 2, 3, 4, 5 };
        Console.WriteLine("Анхны массив : " + string.Join(", ", data));
        Console.WriteLine("Square       : " + string.Join(", ", Map(data, Square)));
        Console.WriteLine("Negate       : " + string.Join(", ", Map(data, Negate)));
    }
}
