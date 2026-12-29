# Phụ lục H · Nhân kỳ dị yếu kiểu Abel

[Mục lục](../README.md) · [Văn bản Raw](https://raw.githubusercontent.com/stoanhoc-07/fuzzy-transform-volterra/main/appendices/module-abel.md) · [Nguồn](../references.md)

Khi $k(t,s)$ bị nhân với $(t-s)^{-\alpha}$, $0<\alpha<1$, giá trị trên đường chéo không hữu hạn. Tích phân trên một đoạn ngắn vẫn nhỏ. Đặt $\beta=1-\alpha$ và xét

$
(V_\alpha f)(t)=\int_a^t(t-s)^{\beta-1}k(t,s)f(s)\,\mathrm ds
$

với $k$ liên tục trên tam giác, $|k|\le M$. Tại $a$ đặt giá trị 0.

## Tích phân Beta và tính liên tục

Với $x,y>0$, đặt $\Gamma(x)=\int_0^\infty r^{x-1}e^{-r}\,\mathrm dr$ và $B(x,y)=\int_0^1 z^{x-1}(1-z)^{y-1}\,\mathrm dz$. Trong tích hai tích phân Gamma, đổi hai biến thành $rz,r(1-z)$ với Jacobian $r$. Hàm không âm cho phép tách tích phân, suy ra $B(x,y)=\Gamma(x)\Gamma(y)/\Gamma(x+y)$. Tích phân từng phần cho $\Gamma(x+1)=x\Gamma(x)$.

Với $\gamma>-1$ và $t>a$, thay $s=a+(t-a)z$ cho

$
\int_a^t(t-s)^{\beta-1}(s-a)^\gamma\,\mathrm ds
=B(\beta,\gamma+1)(t-a)^{\gamma+\beta}.
$

Đặt $\gamma=0$ cho $\|V_\alpha\|\le M\ell^\beta/\beta$. Để chứng minh ảnh liên tục, viết lại bằng $r=t-s$. Với $t'>t$, phần chung $0<r<t-a$ có chênh lệch bị chặn bởi $\ell^\beta/\beta$ nhân môđun liên tục của $k(t,s)f(s)$ theo khoảng cách max tại $t'-t$. Phần dư dài $t'-t$ có tích phân không quá $M\|f\|_\infty(t'-t)^\beta/\beta$ vì $r^{\beta-1}$ giảm. Cả hai tiến về 0.

## Lũy thừa và nghịch đảo

Bắt đầu với $n=0$. Nếu cận dưới đây đúng ở $n$, đưa nó vào tích phân tiếp theo và áp dụng công thức Beta với $\gamma=n\beta$. Thừa số $\Gamma(n\beta+1)$ triệt tiêu, cho đúng cận ở $n+1$. Vậy

$
|(V_\alpha^n f)(t)|\le\|f\|_\infty
\frac{(M\Gamma(\beta))^n(t-a)^{n\beta}}{\Gamma(n\beta+1)}.
$

Chuỗi Mittag–Leffler $E_\beta(z)=\sum_{n\ge0}z^n/\Gamma(n\beta+1)$ hội tụ với mọi $z$. Thật vậy, tích phân Gamma trên $[y,y+1]$ cho $\Gamma(y+1)\ge y^ye^{-y-1}$ khi $y>0$. Lấy căn bậc $n$ với $y=n\beta$ cho mẫu có căn tăng vô hạn. Bởi thế $\sum_{n\ge0}\lambda^nV_\alpha^n$ hội tụ theo chuẩn toán tử với mọi $\lambda$. Nhân hai phía tổng riêng với $\mathrm{Id}-\lambda V_\alpha$ rồi lấy giới hạn cho nghịch đảo như [Chương 6](../chapters/06-volterra.md).

## Ví dụ căn bậc hai

Lấy $a=0$, $\beta=1/2$, $g=k=1$, $\lambda=-1$. Công thức Beta giờ cho đẳng thức ở từng lũy thừa của $V_\alpha$ trên 1. Dùng $\Gamma(1/2)=\sqrt\pi$ từ tích phân Gauss, đặt $x=\sqrt{\pi t}$. Nghiệm là $y(x)=E_{1/2}(-x)$. Lấy đạo hàm chuỗi lũy thừa và dùng truy hồi Gamma được $y'=2xy-2/\sqrt\pi$, $y(0)=1$. Nhân $e^{-x^2}$ và tích phân cho

$
u(t)=e^{\pi t}\operatorname{erfc}(\sqrt{\pi t}),\qquad
\operatorname{erfc}(x)=1-\frac2{\sqrt\pi}\int_0^x e^{-r^2}\,\mathrm dr.
$

Hai hạng đầu là $1-2\sqrt t$. Đạo hàm không bị chặn ở gốc. Vì vậy phải kiểm tra lại giả thiết trơn trước khi dùng cận hình thang của Chương 3. Tại đường chéo, cũng không được đưa trực tiếp giá trị vô hạn vào quy tắc lấy mẫu nút.
