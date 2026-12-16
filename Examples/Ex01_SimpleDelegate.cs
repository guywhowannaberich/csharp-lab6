namespace Lab6.Examples;

// Delegate бол функц заагч: тодорхой сигнатуртай функцийг заадаг төрөл
public delegate int Operation(int a, int b);

public static class Ex01_SimpleDelegate
{
    static int Add(int a, int b) => a + b;
    static int Multiply(int a, int b) => a * b;

    public static void Run()
    {
        Operation op = Add;              // функцийн хаягийг хадгална
        Console.WriteLine($"Add(6, 3)      = {op(6, 3)}");

        op = Multiply;                   // өөр функц руу заалгана
        Console.WriteLine($"Multiply(6, 3) = {op(6, 3)}");

        op = new Operation(Add);         // хуучин бичиглэл
        Console.WriteLine($"Invoke(10, 5)  = {op.Invoke(10, 5)}");
        Console.WriteLine($"Method name    = {op.Method.Name}");
    }
}
