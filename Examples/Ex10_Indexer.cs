namespace Lab6.Examples;

// Индексатор: объектод массив шиг [ ] ашиглан хандах боломж олгоно
public class WeekTemperatures
{
    private readonly int[] temps = new int[7];

    public int this[int day]
    {
        get
        {
            if (day < 0 || day >= temps.Length)
                throw new IndexOutOfRangeException($"Өдөр {day} буруу (0-6).");
            return temps[day];
        }
        set
        {
            if (day < 0 || day >= temps.Length)
                throw new IndexOutOfRangeException($"Өдөр {day} буруу (0-6).");
            temps[day] = value;
        }
    }

    public int Length => temps.Length;
}

public static class Ex10_Indexer
{
    public static void Run()
    {
        var w = new WeekTemperatures();
        int[] values = { -12, -8, -15, -5, -3, -10, -7 };
        for (int i = 0; i < w.Length; i++) w[i] = values[i];   // set

        for (int i = 0; i < w.Length; i++)
            Console.WriteLine($"Өдөр {i}: {w[i]}°C");          // get

        try { w[9] = 0; }
        catch (IndexOutOfRangeException ex) { Console.WriteLine("Алдаа: " + ex.Message); }
    }
}
