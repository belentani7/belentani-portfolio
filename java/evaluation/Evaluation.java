import java.util.List;
public final class Evaluation {
    public record Label(boolean expected, boolean predicted) {}
    public record Metrics(int tp, int fp, int tn, int fn, Double accuracy, Double precision, Double recall, Double f1) {}
    private static Double ratio(int a, int b) { return b == 0 ? null : (double) a / b; }
    public static Metrics evaluate(List<Label> rows) {
        int tp=0, fp=0, tn=0, fn=0;
        for (Label row : rows) {
            if (row.expected()) { if (row.predicted()) tp++; else fn++; }
            else { if (row.predicted()) fp++; else tn++; }
        }
        return new Metrics(tp,fp,tn,fn,ratio(tp+tn,rows.size()),ratio(tp,tp+fp),ratio(tp,tp+fn),ratio(2*tp,2*tp+fp+fn));
    }
    public static void main(String[] args) {
        var balanced = evaluate(List.of(new Label(true,true),new Label(false,true),new Label(true,false),new Label(false,false)));
        if (!balanced.equals(new Metrics(1,1,1,1,.5,.5,.5,.5))) throw new AssertionError(balanced);
        if (!evaluate(List.of()).equals(new Metrics(0,0,0,0,null,null,null,null))) throw new AssertionError("empty");
        if (!evaluate(List.of(new Label(true,false))).f1().equals(0.0)) throw new AssertionError("missed");
        System.out.println("Java evaluation: 3 checks passed");
    }
}
