# Phụ lục E · Số mờ và hệ hai phương trình

[Mục lục](../README.md) · [Văn bản Raw](https://raw.githubusercontent.com/stoanhoc-07/fuzzy-transform-volterra/main/appendices/fuzzy-numbers.md) · [Nguồn](../references.md)

Nhân đoạn $[1,3]$ với $-2$ cho $[-6,-2]$. Khi hạt nhân đổi dấu, quy tắc đơn giản này quyết định cách ghép hai phương trình.

## Biểu diễn bằng lát cắt

Ở mức $0<r\le1$, số mờ chuẩn, lồi có lát cắt đóng $[l(r),v(r)]$. Ta làm việc với giá compact. Hai đầu mút bị chặn, liên tục trái trên $(0,1]$, $l$ không giảm, $v$ không tăng và $l(1)\le v(1)$. Ở 0 dùng giới hạn bên phải, tức bao đóng của hợp các lát dương. Các điều kiện ấy bảo đảm lát lồng nhau. Từ các lát ta khôi phục mức thuộc của $x$ bằng supremum các mức chứa $x$, thêm 0 vào tập lấy supremum. Nếu supremum bằng $r>0$, liên tục trái bảo đảm $x$ nằm trong lát mức $r$.

Ví dụ số tam giác có chân 0 và 4, đỉnh 1, cho $l(r)=r$, $v(r)=4-3r$. Mức $1/2$ cho $[1/2,5/2]$. Cộng hai số theo từng đầu mút. Với $c\ge0$, nhân cho $[cl,cv]$. Với $c<0$, kết quả là $[cv,cl]$. Tổng của một đoạn với đối của nó có thể có độ rộng dương, nên không tùy ý khử hai hạng như trong không gian vectơ.

## Vì sao có thể lấy giới hạn? (T9)

Đặt

$
d_\infty(u,w)=\sup_{0\le r\le1}\max\{|l_u(r)-l_w(r)|,|v_u(r)-v_w(r)|\}.
$

Đây là metric vì trị tuyệt đối thỏa bất đẳng thức tam giác và các lát xác định số mờ. Một dãy Cauchy theo metric này có hai dãy đầu mút Cauchy đều. Tại mỗi $r$, tính đầy đủ của $\mathbb R$ cho giới hạn. Giữ một chỉ số cố định đủ lớn rồi cho chỉ số kia ra vô hạn trong bất đẳng thức Cauchy cho hội tụ đều. Bất đẳng thức thứ tự còn đúng khi lấy giới hạn. Với sai số $\varepsilon$, chọn một cặp đầu mút cách giới hạn dưới $\varepsilon/3$ đều theo $r$, rồi dùng liên tục một phía của cặp ấy với $\varepsilon/3$. Tam giác cho liên tục một phía của giới hạn. Giới hạn bị chặn vì cách đều một cặp bị chặn một khoảng hữu hạn. Do đó không gian này đầy đủ.

Nếu $s\mapsto y(s)$ liên tục theo $d_\infty$, định nghĩa tích phân trên đoạn theo hai đầu mút của từng lát. Tổng Riemann với trọng số dương bảo toàn thứ tự. Sai số giữa hai tổng qua một phân hoạch mịn chung bị chặn bởi độ dài đoạn nhân tổng hai môđun liên tục theo $d_\infty$. Tính đầy đủ vừa chứng minh cho giới hạn đồng thời ở mọi mức.

## Tổng và độ rộng (T8)

Với mỗi mức cố định, $C(I)^2$ mang chuẩn $\|(L,U)\|=\max(\|L\|_\infty,\|U\|_\infty)$. Dãy Cauchy theo chuẩn này tương đương hai dãy Cauchy trong $C(I)$. Hai giới hạn liên tục ghép thành giới hạn trong không gian tích nên đây là không gian Banach.

Hấp thụ tham số vào $p=\lambda k$, đặt $p_+=\max(p,0)$, $p_-=\max(-p,0)$. Viết $K[p]$ cho toán tử Volterra có nhân $p$ hoặc ma trận ở Chương 7 được lập tuyến tính theo $p$. Tại một mức cố định, gọi $L,U$ là hai đầu mút nghiệm và $f_l,f_v$ là hai đầu mút nguồn. Quy tắc đổi đầu cho

$
\binom L U=\binom{f_l}{f_v}+
\begin{pmatrix}K[p_+]&-K[p_-]\\-K[p_-]&K[p_+]\end{pmatrix}\binom L U .
$

Nhân một ma trận khối có hàng đầu $(A,B)$, hàng sau $(B,A)$ với $(x,x)^T$ và $(-x,x)^T$ cho tác động tương ứng của $A+B$ và $A-B$. Cộng rồi trừ hai hàng, với $S=L+U$, $D=U-L$, được

$
S=f_l+f_v+K[p]S,\qquad D=f_v-f_l+K[|p|]D.
$

Giải hai hệ rồi lấy $L=(S-D)/2$, $U=(S+D)/2$. Chẳng hạn $p=-1$ và nguồn $[1,3]$ không đổi trên đoạn bắt đầu tại 0 cho $S=4e^{-t}$, $D=2e^t$. Thay trực tiếp vào hai phương trình tích phân để kiểm tra dấu.

Trong bài toán liên tục, chuỗi Neumann với nhân $|p|$ giữ độ rộng không âm. Khi tính số còn phải kiểm tra thứ tự và tính lồng nhau theo mức. Nếu $p=t-s$, trị tuyệt đối có nếp gấp trên đường chéo hình vuông. Phải xét những ô cắt nếp gấp như ở [Chương 5](../chapters/05-f-transform-2d.md) trước khi dùng khai triển bậc hai.
