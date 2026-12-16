namespace Lab6.Examples;

public static class Ex07_MultiCatchFinally
{
    static void GetItem(int[] arr, int index)
    {
        try
        {
            Console.WriteLine($"arr[{index}] = {arr[index]}");
        }
        catch (IndexOutOfRangeException)
        {
            Console.WriteLine($"Индекс {index} массивын хязгаараас гарлаа.");
        }
        catch (NullReferenceException)
        {
            Console.WriteLine("Массив null байна.");
        }
        catch (Exception ex)        // ерөнхий catch хамгийн сүүлд байна
        {
            Console.WriteLine("Бусад алдаа: " + ex.Message);
        }
        finally
        {
            Console.WriteLine("  finally: алдаа гарсан эсэхээс үл хамааран ажиллалаа.");
        }
    }

    public static void Run()
    {
        int[] arr = { 10, 20, 30 };
        GetItem(arr, 1);
        GetItem(arr, 5);
        GetItem(null!, 0);
    }
}
