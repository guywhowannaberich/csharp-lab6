using System.Text;
using Lab6.Examples;

Console.OutputEncoding = Encoding.UTF8;

var examples = new (string Name, Action Run)[]
{
    ("01 Энгийн delegate", Ex01_SimpleDelegate.Run),
    ("02 Delegate-ийг параметрээр дамжуулах", Ex02_Callback.Run),
    ("03 Multicast delegate", Ex03_Multicast.Run),
    ("04 Anonymous method, lambda, Func/Action/Predicate", Ex04_Lambda.Run),
    ("05 Event", Ex05_Event.Run),
    ("06 try-catch", Ex06_TryCatch.Run),
    ("07 Олон catch ба finally", Ex07_MultiCatchFinally.Run),
    ("08 throw ба өөрийн Exception", Ex08_CustomException.Run),
    ("09 checked ба exception filter", Ex09_CheckedFilter.Run),
    ("10 Энгийн индексатор", Ex10_Indexer.Run),
    ("11 string ба 2 хэмжээст индексатор", Ex11_Indexer2.Run),
    ("12 Утга, ref, out параметр", Ex12_RefOut.Run),
    ("13 params параметр", Ex13_Params.Run),
    ("14 Optional ба named параметр", Ex14_OptionalNamed.Run),
};

var pick = args.Length > 0 ? int.Parse(args[0]) : 0;
for (int i = 0; i < examples.Length; i++)
{
    if (pick != 0 && pick != i + 1) continue;
    if (pick == 0) Console.WriteLine($"===== {examples[i].Name} =====");
    examples[i].Run();
    if (pick == 0) Console.WriteLine();
}
