# Phụ lục G · Từ trung bình đến phép biến đổi F bậc cao

[Mục lục](../README.md) · [Văn bản Raw](https://raw.githubusercontent.com/stoanhoc-07/fuzzy-transform-volterra/main/appendices/module-fm.md) · [Nguồn](../references.md)

Trên nón trong, hàm $f(x)=x-t_i$ có trung bình bằng 0. Làm sao giữ được thông tin về độ dốc? Ta thay hằng số tốt nhất ở [Chương 4](../chapters/04-f-transform-1d.md) bằng đa thức tốt nhất trên từng giá. Xem thêm [[perfilieva2011higher](../references.md#ref-perfilieva2011higher)].

## Trực giao trên một giá

Cho $w$ liên tục không âm trên $[c,d]$, dương trong khoảng mở. Đặt

$
\langle f,g\rangle_w=\int_c^d f(x)g(x)w(x)\,\mathrm dx,\qquad
\|f\|_w^2=\langle f,f\rangle_w.
$

Đây là tích vô hướng thực trên $C[c,d]$. Tính song tuyến và đối xứng theo tích phân. Nếu $f$ khác 0, liên tục cho một khoảng con ở trong nơi $f^2w>0$, nên chuẩn dương. Với $g\ne0$, thế $z=\langle f,g\rangle_w/\|g\|_w^2$ vào $0\le\|f-zg\|_w^2$ cho Cauchy–Schwarz. Khi $g=0$ bất đẳng thức hiển nhiên.

Khởi đầu $\psi_0=1$. Với $j\ge1$ đặt

$
\psi_j=x^j-\sum_{l<j}\frac{\langle x^j,\psi_l\rangle_w}{\|\psi_l\|_w^2}\psi_l .
$

Lấy tích với từng $\psi_l$, các hạng chéo bằng 0 theo quy nạp, còn đúng một hạng khử tích với $x^j$. Đa thức mới có hệ số đầu 1 nên khác 0. Đó là Gram–Schmidt. Các đa thức đến bậc $m$ tạo cơ sở vì có bậc khác nhau.

## Chiếu bình phương tối thiểu

Đặt $c_j=\langle f,\psi_j\rangle_w/\|\psi_j\|_w^2$ và $P_m=\sum_{j=0}^mc_j\psi_j$. Khi đó $f-P_m$ trực giao mọi đa thức bậc không quá $m$. Với một đa thức $Q$ như thế,

$
\|f-Q\|_w^2=\|f-P_m\|_w^2+\|P_m-Q\|_w^2 .
$

Do đó $P_m$ là cực tiểu duy nhất. Từ $P_m=P_{m-1}+c_m\psi_m$ suy ra sai số bình phương giảm đúng $c_m^2\|\psi_m\|_w^2$. Lập luận dùng hữu hạn vectơ nên không đòi hỏi tính đầy đủ theo chuẩn này.

Lấy $w=A_i$ trên giá của nó và gọi phép chiếu vừa xây là $F_i^m[f]$. Trên nón đầy đủ có thể dùng lại cơ sở chuẩn theo biến $(x-t_i)/h$ do đổi biến chỉ nhân tích vô hướng với $h$. Tái tạo bằng $\sum_i A_i(x) F_i^m[f](x)$. Nếu $f$ đã là đa thức bậc không quá $m$, mỗi phép chiếu cho chính nó và tổng các nón bằng 1.

## Thử với hàm bình phương

Khi $m=0$, ta thu $F_i[f]$. Với $m=1$ trên giá đối xứng, lấy $y=x-t_i$, hai hướng $1,y$ trực giao. Hệ số của $y$ bằng $\int fyA_i/\int y^2A_i$. Với $f=x^2=t_i^2+2t_i y+y^2$, mômen lẻ bằng 0, nên

$
F_i^1[f](x)=t_i^2+h^2/6+2t_i(x-t_i).
$

Ở đầu trái, phải trực giao hóa lại. Hướng thứ hai là $y-h/3$ và bình phương chuẩn chia khối lượng bằng $h^2/6-h^2/9=h^2/18$. Dùng hướng chưa trừ trung bình ở đây sẽ cho hệ số dốc khác 0 ngay với hàm hằng.
