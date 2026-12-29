# Chương 3 · Nội suy, hình thang, Gauss–Legendre và thác triển

[Mục lục](../README.md) · [Văn bản Raw](https://raw.githubusercontent.com/stoanhoc-07/fuzzy-transform-volterra/main/chapters/03-approximation.md) · [Nguồn](../references.md)

| Buổi | Câu hỏi chính | Tự dựng lại | Vận dụng |
|---|---|---|---|
| [1](#xap-xi-tong-quat) | Vì sao khớp mẫu vẫn có sai số? | Dựng phần dư nội suy từ Rolle. | Chặn sai số nội suy $\exp(t)$ trên $[0,1]$ với 8 đoạn. |
| [2](#buoi-3-2) | Khi nào cần chia miền tích phân? | Tích phân cận nội suy rồi cộng trên các đoạn. | Tự giải bài điểm gãy ở cuối phần lý thuyết. |

<a id="xap-xi-tong-quat"></a>

## Bài toán xấp xỉ trong không gian định chuẩn

<a id="def-best-error"></a>

**Định nghĩa 3.1 · Khoảng cách đến tập xấp xỉ**

Cho $(X,\|\cdot\|)$ là một không gian định chuẩn, $V\subseteq X$ khác rỗng và $f\in X$. **Sai số xấp xỉ tốt nhất** của $f$ bởi các phần tử của $V$ là

$
E(f,V)_X=\operatorname{dist}(f,V)=\inf_{v\in V}\|f-v\|_X.
$

Nếu $v_*\in V$ thỏa $\|f-v_*\|_X=E(f,V)_X$ thì $v_*$ gọi là một xấp xỉ tốt nhất. Một **toán tử xấp xỉ** $T:X\to V$ chọn một phần tử $Tf$ cho mỗi $f$. Luôn có $E(f,V)_X\le\|f-Tf\|_X$.

Với $X=\mathbb R$, $V=(0,1)$, $f=0$, ta có $E(0,V)=0$ do $1/n\to0$ khi $n\ge2$, nhưng $0\notin V$. Nếu $V=\{-1,1\}$ thì có hai điểm cùng đạt khoảng cách nhỏ nhất tới $0$. Điều kiện tồn tại và duy nhất trong [Mệnh đề 2.4](02-functional-analysis.md#prp-projection-h) vì thế có vai trò riêng.

<a id="prp-distance-density"></a>

**Mệnh đề 3.1 · Tính liên tục của sai số tốt nhất và tiêu chuẩn trù mật**

Với $f,g\in X$, $\lvert E(f,V)_X-E(g,V)_X\rvert\le\|f-g\|_X$. Nếu $\varnothing\ne V_1\subseteq V_2\subseteq\cdots\subseteq X$ thì

$
\lim_{n\to\infty} E(f,V_n)_X=0\quad\text{với mọi }f\in X
\quad\Longleftrightarrow\quad \overline{\bigcup_{n\ge1}V_n}=X.
$

**Chứng minh.**

Với mọi $v\in V$, $E(f,V)_X\le\|f-g\|_X+\|g-v\|_X$. Lấy infimum theo $v$ rồi đổi vai trò $f,g$ được bất đẳng thức. Với họ tăng dần,

$
0\le E(f,V_{n+1})_X\le E(f,V_n)_X,\qquad
\inf_n E(f,V_n)_X=\inf_{v\in\bigcup_n V_n}\|f-v\|_X.
$

Vế phải bằng 0 đúng khi mọi quả cầu tâm $f$ giao với hợp trên. Áp dụng [Định nghĩa 1.4](01-real-analysis.md#def-metric).

$\square$

<a id="prp-projection-bound"></a>

**Mệnh đề 3.2 · Sai số của một phép chiếu bị chặn**

Cho $P:X\to X$ tuyến tính bị chặn, $P^2=P$ và $V=P(X)$. Khi ấy

$
E(f,V)_X\le\|f-Pf\|_X\le(1+\|P\|)E(f,V)_X .
$

**Chứng minh.**

Với $v=Px$ ta có $Pv=P^2x=v$. Suy ra

$
f-Pf=(f-v)-P(f-v),\qquad
\|f-Pf\|\le(1+\|P\|)\|f-v\|.
$

Lấy infimum theo $v\in V$ cho cận trên. Cận dưới do $Pf\in V$.

$\square$

<a id="exm-two-best"></a>

**Ví dụ 3.1 · Một hàm và hai hằng số tối ưu**

Trên $[0,1]$, xét $f(x)=x^2$ và $V$ gồm các hàm hằng. Theo chuẩn đều,

$
\|f-c\|_\infty=\max(|c|,|1-c|)\ge\tfrac12,
$

dấu bằng khi $c=1/2$. Theo chuẩn $L^2$,

$
\|f-c\|_2^2=\tfrac15-\tfrac23c+c^2=(c-\tfrac13)^2+\tfrac4{45}.
$

Hằng số tối ưu lúc này là $1/3$. Mọi kết luận về xấp xỉ tốt nhất đều cần chỉ rõ tập $V$ và tiêu chuẩn sai số.

## Xấp xỉ đều trên đoạn bất kỳ

<a id="prp-positive-local"></a>

**Mệnh đề 3.3 · Toán tử dương bảo toàn hằng**

Cho $T:C([a,b])\to C([a,b])$ tuyến tính dương, $T1=1$. Với $\delta>0$, đặt $r_x(s)=(s-x)^2$. Khi đó

$
|Tf(x)-f(x)|\le \omega_f(\delta)+\frac{2\|f\|_\infty}{\delta^2}(Tr_x)(x).
$

Nếu một dãy các toán tử như vậy thỏa $\sup_{x\in[a,b]}(T_n r_x)(x)\to0$ thì $T_nf\to f$ đều với mọi $f\in C([a,b])$.

**Chứng minh.**

Khi $|s-x|\le\delta$, hiệu bị chặn bởi $\omega_f(\delta)$. Khi $|s-x|>\delta$, dùng $1<(s-x)^2/\delta^2$. Vậy trên toàn đoạn,

$
|f(s)-f(x)|\le\omega_f(\delta)+2\|f\|_\infty r_x(s)/\delta^2.
$

Giữ $x$ cố định và áp dụng $T$ theo $s$,

$
|Tf(x)-f(x)|=|T(f-f(x)1)(x)|\le T(|f-f(x)1|)(x).
$

Tính dương và $T1=1$ cho cận đã nêu. Cho trước $\varepsilon>0$, chọn $\delta$ để hạng thứ nhất nhỏ hơn $\varepsilon/2$ theo [Định lý 1.1](01-real-analysis.md#thm-heine). Giữ $\delta$ cố định rồi chọn $n$ đủ lớn để hạng thứ hai nhỏ hơn $\varepsilon/2$ đồng thời với mọi $x$.

$\square$

<a id="cor-bernstein"></a>

**Hệ quả 3.1 · Xấp xỉ đa thức bằng công thức Bernstein**

Cho $f\in C([a,b])$, $z=(x-a)/(b-a)$ và $n\ge1$. Đa thức

$
B_n f(x)=\sum_{j=0}^n f\left(a+(b-a)\frac jn\right)\binom nj z^j(1-z)^{n-j}
$

hội tụ đều tới $f$. Do đó tập đa thức trù mật trong $C([a,b])$ theo chuẩn đều.

**Chứng minh.**

Đặt $w_j=\binom njz^j(1-z)^{n-j}\ge0$. Khai triển $G(t)=(1-z+zt)^n=\sum_j w_j t^j$ và tính tại $1$,

$
\sum_jw_j=1,\qquad \sum_j j w_j=G'(1)=nz,\qquad
\sum_j j(j-1)w_j=G''(1)=n(n-1)z^2 .
$

Do $j^2=j(j-1)+j$,

$
\begin{aligned}
(B_n r_x)(x)&=(b-a)^2\sum_j (j/n-z)^2w_j\\
&=(b-a)^2\left(\frac{n(n-1)z^2+nz}{n^2}-2z^2+z^2\right)\\
&=(b-a)^2z(1-z)/n\le(b-a)^2/(4n).
\end{aligned}
$

Dùng [Mệnh đề 3.3](#prp-positive-local) cho $B_n$. Với mỗi $f$, dãy đa thức vừa dựng có sai số đều tiến về 0, đúng theo định nghĩa trù mật.

$\square$

## Tính diện tích từ vài mẫu

Với $\int_0^1 e^{-t^2}\,\mathrm d t$, quy tắc trung điểm cho $e^{-1/4}$, hình thang cho $(1+e^{-1})/2$. Nếu được tự chọn hai điểm lấy mẫu, có thể tăng bậc chính xác không?

Biết $f(0)=0$, $f(1)=1$ có đủ để tìm $f(1/2)$ không? Cả $t$ lẫn $t^2$ đều cho hai số đo ấy. Nối bằng đoạn thẳng là một lựa chọn. Ta sẽ lượng hóa cái giá của lựa chọn này nhờ độ cong.

<a id="exm-triangle-data"></a>

**Ví dụ 3.2 · Xác định đại lượng cần xấp xỉ**

Ba mẫu $(0,0),(1/2,1/4),(1,1)$ xác định hai đoạn thẳng. Giá trị nội suy ở $1/4$ là $1/8$. Diện tích dưới cả hai đoạn là $1/16+5/16=3/8$. Nếu dữ liệu đến từ $t^2$, sai số ở điểm đang xét là $1/16$, còn sai số tích phân là $3/8-1/3=1/24$. Ta sẽ tìm hằng số tốt nhất cho từng phép đo.

## Từ hai mẫu tới một hàm

<a id="def-subdivision"></a>

**Định nghĩa 3.2 · Phép chia bất kỳ và độ mịn**

Cho đoạn $[a,b]$ với $a<b$ và phép chia $\mathcal P=(x_1,\ldots,x_n)$, $a=x_1<\cdots<x_n=b$. Ký hiệu

$
J_i=[x_i,x_{i+1}],\qquad h_i=x_{i+1}-x_i,\qquad H=\max_{1\le i<n} h_i .
$

Trong giải tích số, các điểm chia gọi là **nút**, tập các nút là **lưới**, $J_i$ là **ô**, $h_i$ là **bước cục bộ**, $H$ là **độ mịn** của phép chia. Phép chia đều khi mọi $h_i=h=(b-a)/(n-1)$.

Nội suy affine từng đoạn được xác định với $x\in J_i$ bởi

$
(\Pi_{\mathcal P}f)(x)=\frac{x_{i+1}-x}{h_i}f(x_i)+\frac{x-x_i}{h_i}f(x_{i+1}).
$

<a id="prp-nonuniform-approx"></a>

**Mệnh đề 3.4 · Hội tụ trên các phép chia bất kỳ**

Với $f\in C([a,b])$, $\|f-\Pi_{\mathcal P}f\|_\infty\le\omega_f(H)$. Nếu $f$ Lipschitz hằng $L$, cận có thể thay bằng $LH/2$.

**Chứng minh.**

Với $\theta=(x-x_i)/h_i$, ta có

$
\begin{aligned}
|f(x)-\Pi_{\mathcal P}f(x)|
&\le(1-\theta)|f(x)-f(x_i)|+\theta|f(x)-f(x_{i+1})|\\
&\le(1-\theta)\omega_f(H)+\theta\omega_f(H)=\omega_f(H).
\end{aligned}
$

Nếu $f$ Lipschitz thì dòng đầu không vượt $2Lh_i\theta(1-\theta)\le LH/2$. Lấy cực đại theo các đoạn con. Khi $H\to0$, tính liên tục đều cho $\omega_f(H)\to0$.

$\square$

**Điều kiện giới hạn.** Trên $[0,1]$, chỉ chia nhỏ $[0,1/2]$ và giữ nguyên $[1/2,1]$. Số nút tăng vô hạn nhưng $H=1/2$. Với $f(x)=x^2$, sai số tại $3/4$ luôn bằng $|(1/4+1)/2-9/16|=1/16$.

Từ đây, ta xét riêng phép chia đều và viết $t_i$ thay cho $x_i$ để thống nhất với biến thời gian trong phương trình Volterra.

<a id="def-hat"></a>

**Định nghĩa 3.3 · Lưới, hàm nón và nội suy tuyến tính từng khúc**

Trên $[a,b]$, lưới đều có $n\ge2$ nút $t_i=a+(i-1)h$, $h=(b-a)/(n-1)$. Đặt $S_h$ là không gian các hàm liên tục, affine trên từng ô $J_i=[t_i,t_{i+1}]$. Ta gọi đó là tuyến tính từng khúc (*piecewise linear*). Hàm nón tam giác (*hat function*) $A_i(t)=\max(0,1-|t-t_i|/h)$ thỏa $A_i(t_j)=\delta_{ij}$, với $\delta_{ij}$ là ký hiệu Kronecker, bằng 1 nếu $i=j$ và bằng 0 nếu $i\ne j$. Với $\theta=(t-t_i)/h$ trên $J_i$, chỉ $A_i=1-\theta$, $A_{i+1}=\theta$ có thể khác 0.

**Nội suy** (*interpolation*) là xấp xỉ (*approximation*) khớp dữ liệu đã cho. Toán tử nội suy tại nút gửi $f$ tới

$
\Pi_h f=\sum_j f(t_j)A_j,\qquad
(\Pi_h f)(t)=(1-\theta)f(t_i)+\theta f(t_{i+1}).
$

<a id="prp-nodal"></a>

**Mệnh đề 3.5 · Tính duy nhất, ổn định và phép chiếu**

Với $v\in S_h$ có $\|v\|_\infty=\max_j|v(t_j)|$. Toán tử $\Pi_h$ là phép chiếu lên $S_h$, nghĩa là $\Pi_h^2=\Pi_h$ và ảnh của nó bằng $S_h$. Hơn nữa $\|\Pi_h\|=1$.

**Chứng minh.**

Đặt $v_i=v(t_i)$. Trên $J_i$, với $0\le\theta\le1$,

$
\begin{aligned}
v(t)&=(1-\theta)v_i+\theta v_{i+1}=(\Pi_h v)(t), \\
|v(t)|&\le (1-\theta)|v_i|+\theta|v_{i+1}|\le\max_j|v_j|.
\end{aligned}
$

Chiều ngược lại do $\{t_j\}\subset I$. Vì $\Pi_h f\in S_h$ và $\Pi_h|_{S_h}=\mathrm{Id}_{S_h}$ nên $\Pi_h^2 f=\Pi_h f$ và $\operatorname{Im}\Pi_h=S_h$. Cuối cùng

$
\|\Pi_h f\|_\infty=\max_j|f(t_j)|\le\|f\|_\infty,\qquad \Pi_h1=1.
$

$\square$

<a id="cor-sample-error"></a>

**Hệ quả 3.2 · Nhiễu dữ liệu không bị khuếch đại**

Với $c\in\mathbb R^n$, đặt $v_c=\sum_i c_iA_i$, $\eta=\max_i|c_i-f(t_i)|$. Khi đó

$
\|v_c-\Pi_h f\|_\infty=\eta,\qquad
\|f-v_c\|_\infty\le\|f-\Pi_h f\|_\infty+\eta.
$

**Chứng minh.**

Áp dụng [Mệnh đề 3.5](#prp-nodal) cho $v_c-\Pi_h f\in S_h$ rồi dùng bất đẳng thức tam giác,

$
\begin{aligned}
\|v_c-\Pi_h f\|_\infty&=\max_j\left|\sum_i(c_i-f(t_i))\delta_{ij}\right|=\eta,\\
\|f-v_c\|_\infty&=\|(f-\Pi_h f)+(\Pi_h f-v_c)\|_\infty\\
&\le\|f-\Pi_h f\|_\infty+\eta.
\end{aligned}
$

$\square$

Mỗi mẫu đang tham gia cách $t$ không quá $h$. Nhân cận sai số tại từng mẫu với trọng số rồi cộng được $\|f-\Pi_h f\|_\infty\le\omega_f(h)$, ngay cả khi $f$ không có đạo hàm.

![H3.1 · Tổng sáu nón bằng 1. Tăng số nút làm dây cung bám sát hàm sin.](../assets/figs/ch03_fig01_hat_basis.svg)

## Sai số giữa các nút

<a id="thm-interpolation"></a>

**Định lý 3.1 · Chặn bằng đạo hàm cấp hai**

Nếu $f\in C^2(I)$, trên mỗi ô $[l,r]$ và với từng $x$ bên trong có một $\xi_x\in(l,r)$ sao cho

$
f(x)-\Pi_h f(x)=\frac{f''(\xi_x)}2(x-l)(x-r).
$

Do đó $\|f-\Pi_h f\|_\infty\le h^2\|f''\|_\infty/8$. Hằng $1/8$ không thể giảm trên toàn lớp.

**Chứng minh.**

Cố định $x\in(l,r)$, đặt $e=f-\Pi_h f$ và

$
c=\frac{e(x)}{(x-l)(x-r)},\qquad H(y)=e(y)-c(y-l)(y-r).
$

Vì $(\Pi_h f)|_{[l,r]}$ affine nên $H\in C^2([l,r])$. Áp dụng [Định lý 1.2](01-real-analysis.md#thm-rolle) cho $H$ trên hai đoạn rồi cho $H'$ giữa hai nghiệm vừa tìm được,

$
\begin{aligned}
H(l)=H(x)=0&\implies \exists\,\alpha\in(l,x)\colon H'(\alpha)=0,\\
H(x)=H(r)=0&\implies \exists\,\beta\in(x,r)\colon H'(\beta)=0,\\
H'(\alpha)=H'(\beta)&\implies \exists\,\xi_x\in(\alpha,\beta)\colon H''(\xi_x)=0.
\end{aligned}
$

Tính đạo hàm theo $y$ với $c$ cố định,

$
\begin{aligned}
H'(y)&=f'(y)-\frac{f(r)-f(l)}{r-l}-c(2y-l-r),\\
0=H''(\xi_x)&=f''(\xi_x)-2c,\\
e(x)&=c(x-l)(x-r)=\tfrac12 f''(\xi_x)(x-l)(x-r).
\end{aligned}
$

Do $e(l)=e(r)=0$, trên toàn ô ta có

$
\begin{aligned}
(x-l)(r-x)&=\frac{h^2}{4}-\left(x-\frac{l+r}{2}\right)^2,\\
|e(x)|&\le\tfrac12\|f''\|_{\infty,[l,r]}\,(x-l)(r-x)\\
&\le \tfrac18 h^2\|f''\|_{\infty,I}.
\end{aligned}
$

Lấy cực đại theo các ô. Với $f(t)=t^2$, $|e((l+r)/2)|=h^2/4=h^2\|f''\|_\infty/8$.

$\square$

Với $f(t)=t^2$, $\Pi_h f-f=(t-l)(r-t)$ trên ô. Ba nút $0,1/2,1$ cho sai số lớn nhất $1/16$ tại $1/4,3/4$. Thay $\|f''\|=2$ trong [Định lý 3.1](#thm-interpolation) cho đúng $1/16$. Hệ số $1/8$ không thể giảm chung cho lớp này.

**Hai lượt Rolle trên cùng một đồ thị.** Lấy $f(y)=y^3$ trên đoạn đơn vị. Với $x$ đang chọn, $c=1+x$ và $H(y)=y(y-1)(y-x)$. Chuyển từ $H$ sang $H'$ rồi $H''$. Ba nghiệm đầu tạo ra hai nghiệm $\alpha,\beta$ và sau cùng một nghiệm $\xi$. Tự kiểm tra $\xi=(1+x)/3$ và $f''(\xi)/2=1+x$.

**Dự đoán.** Nếu hàm phụ có ba nghiệm phân biệt thì đạo hàm thứ nhất có ít nhất mấy nghiệm?

*Mô phỏng tương tác có trong bản Quarto.*

**Giải thích.** Ghép từng cặp nghiệm kề nhau và lặp lại cho đạo hàm thứ hai.

**Thử trên hình.** Tăng từ 5 lên 9 nút để chia đôi bước. Tự tính sai số lớn nhất trước khi so với kết quả.

**Dự đoán.** Tăng từ 5 lên 9 nút thì sai số ở giữa đoạn giảm mấy lần?

*Mô phỏng tương tác có trong bản Quarto.*

**Giải thích.** Tính lại độ dài từng đoạn trước khi dùng bình phương của nó.

<a id="exm-interpolation-budget"></a>

**Ví dụ 3.3 · Chọn lưới theo sai số yêu cầu**

Cần nội suy $e^t$ trên $[0,1]$ với sai số đều không quá $10^{-3}$. Từ $\|f''\|_\infty=e$, điều kiện đủ là $N\ge\sqrt{e/(8\cdot10^{-3})}\approx18{,}43$. Chọn 19 ô, tức 20 nút. Nếu các mẫu có thể sai $4\cdot10^{-4}$ thì theo [Hệ quả 3.2](#cor-sample-error) chỉ còn $6\cdot10^{-4}$ cho nội suy. Tính lại cho $N\ge23{,}80$, chọn 24 ô. Đây là số ô đủ theo cận, chưa kết luận tối thiểu thực tế.

<a id="def-order"></a>

**Định nghĩa 3.4 · Bậc sai số và miền đo**

Với $e_h=f-v_h$, phân biệt $E_N=\max_i|e_h(t_i)|$, $E_J=\sup_{t\in J}|e_h(t)|$ và $E_I=\|e_h\|_\infty$. Ký hiệu $E=O(h^p)$ nếu tồn tại $C,h_0>0$ sao cho $|E(h)|\le Ch^p$ khi $0<h<h_0$ dọc lưới đang xét. $C$ có thể phụ thuộc $f,I$, phải độc lập $h$ và cả chỉ số ô nếu tuyên bố đều. $E=o(h^p)$ nghĩa là $E/h^p\to0$. Bậc hội tụ (*convergence order*) ít nhất $p$ ứng với chặn $O(h^p)$, bậc đúng $p$ được bảo đảm nếu còn có cận dưới $ch^p$ với $c>0$ khi $h$ đủ nhỏ.

Hàm $f(t)=|t-c|$ được nội suy đúng nếu $c$ là nút. Nếu $c$ giữa ô và cách đều hai đầu, hai mẫu cùng bằng $h/2$ còn $f(c)=0$. Dãy lưới có $c=1/2$ và số ô lẻ trên $[0,1]$ cho sai số $h/2$. Không có đạo hàm cấp hai tại điểm gãy để áp dụng định lý.

![H3.2 · Sai số của bình phương chạm cận bậc hai, trong khi căn bậc hai chỉ cho độ dốc ½.](../assets/figs/ch03_fig02_interp_error.svg)

<a id="bac-toi-uu"></a>

### Khi chia đôi độ dài mỗi đoạn, sai số có giảm bốn lần?

**Vấn đáp 1.12–1.17.** Giữ $[a,b]$ cố định. Chia đôi từng đoạn biến $N$ đoạn thành $2N$ đoạn, $n=N+1$ nút thành $2n-1$ nút và $h=(b-a)/N$ thành $h/2$. Với cùng một hằng $C>0$, ta có

$
\frac{C(h/2)^2}{Ch^2}=\frac14.
$

Tử và mẫu ở đây là hai **cận**. Nếu $E(1)=1/2$ và $E(1/2)=1/4$, cả hai vẫn thỏa $E(h)\le h^2$, dù tỉ số là $1/2$. Trên cả khoảng $0<h\le1$, lấy $E(h)=h^3$ cũng thỏa cận đó nhưng cho tỉ số $1/8$. Thật vậy, với $0<h<1$ ta có $\partial_p h^p=h^p\log h<0$. Vì thế mọi $p>2$ đều cho một ví dụ $h^p\le h^2$.

<a id="def-two-sided-order"></a>

**Định nghĩa 3.5 · Cận hai phía và bậc chung của một lớp**

Cho $E(h)\ge0$ và $r>0$. Viết $E(h)=\Theta(h^r)$ khi tồn tại $c,C,h_0>0$ sao cho

$
c h^r\le E(h)\le C h^r\qquad(0<h<h_0).
$

Chỉ xét các $h$ khả dụng. Với $E_f(h)=\|Q_h f-f\|_\infty$, gọi $r$ là **bậc chung tối ưu** trên lớp $X$ nếu mọi $f\in X$ đều có $E_f(h)=O(h^r)$ và không số mũ nào lớn hơn có tính chất này. Hằng số và ngưỡng có thể phụ thuộc $f$.

So sánh với [Định nghĩa 3.4](#def-order). Nếu $E(h)=o(h^2)$ thì $E(h)/h^2\to0$, loại trừ cận dưới dương cho tỉ số này. Do $n/2\le n-1<n$ khi $n\ge2$, ta có $h^2=\Theta(n^{-2})$. Cận $O(h^2)$ tương đương $O(n^{-2})$ trên đoạn cố định. Riêng $o(n^2)$ vẫn cho phép dãy sai số tăng như $n$.

**Tìm ý tưởng.** Muốn bác bỏ bậc cao hơn, ta cần ép sai số từ dưới. Hai cận trên cho cùng một số không cho phép so sánh hai vế phải. Định lý kẹp chỉ cho $E(h)\to0$ từ $0\le E(h)\le Ch^r$.

<a id="prp-witness-order"></a>

**Mệnh đề 3.6 · Kiểm tra bậc tối ưu bằng một hàm**

Giả sử $E_f(h)=O(h^r)$ với mọi $f\in X$. Nếu có $f_0\in X$ và $c>0$ sao cho $E_{f_0}(h)\ge ch^r$ trên mọi lưới đủ mịn thì $r$ là bậc chung tối ưu.

**Chứng minh.**

Nếu $p>r$ dùng được cho toàn lớp thì có $M,h_1>0$ sao cho $E_{f_0}(h)\le Mh^p$ khi $0<h<h_1$. Trên các lưới thỏa cả hai điều kiện,

$
ch^r\le E_{f_0}(h)\le Mh^p\quad\Longrightarrow\quad
0<c\le Mh^{p-r}\longrightarrow0,
$

mâu thuẫn. Đặc biệt, một sai số $\Theta(h^2)$ không thể là $O(h^p)$ với $p>2$.

$\square$

Phủ định chính xác của việc tăng được bậc chung là $\forall p>r,\ \exists f_p\in X$ sao cho $E_{f_p}\notin O(h^p)$. Một hàm duy nhất dùng cho mọi $p$ là điều kiện đủ. Những hàm được tái tạo đúng có sai số bằng 0 và vẫn thuộc lớp đang xét.

**Dự đoán.** Chọn $h=2^{-j}$. Nếu hệ số trước $h^2$ luân phiên giữa 1 và 3, liệu tỉ số $E(h/2)/E(h)$ có giới hạn? Đổi mô hình rồi kéo $j$. Trục đứng biểu diễn $E(h)/h^2$.

*Mô phỏng tương tác có trong bản Quarto.*

**Giải thích.** Viết $E(h)=h^2 a(h)$ để tách tỉ số thành $a(h/2)/(4a(h))$. Nếu $a(h)\to A>0$ thì tỉ số tiến về $1/4$. Hai cận dương cho $a(h)$ chưa bảo đảm điều này. Thử lại trong [bài 2 về sai số biên](04-f-transform-1d.md#tu-luyen-bien).

## Bốn góc hình chữ nhật

<a id="def-bilinear"></a>

**Định nghĩa 3.6 · Nội suy song tuyến tính**

Song tuyến tính (*bilinear*, theo nghĩa nội suy) trên ô là dạng $a_0+a_1t+a_2s+a_3ts$. Với tọa độ tương đối $\theta,\eta$, nội suy theo $s$ rồi theo $t$ cho bốn trọng số
$(1-\theta)(1-\eta),\theta(1-\eta),(1-\theta)\eta,\theta\eta$ theo thứ tự trái dưới, phải dưới, trái trên, phải trên. Chúng cộng thành 1, nên cực đại trị tuyệt đối đạt tại một đỉnh. Ví dụ với $ts$ trên hình vuông đơn vị, chỉ góc phải trên đóng góp, cho $\theta\eta=ts$.

<a id="prp-bilinear"></a>

**Mệnh đề 3.7 · Cận theo hai phương độc lập**

Nếu các đạo hàm riêng cấp hai thuần liên tục tới biên thì

$
\|f-\Pi_t\Pi_s f\|_\infty\le
(h_t^2\|f_{tt}\|_\infty+h_s^2\|f_{ss}\|_\infty)/8 .
$

**Chứng minh.**

Với $s$ cố định, áp dụng [Định lý 3.1](#thm-interpolation) theo $t$. Đổi vai trò hai biến rồi lấy supremum trên hình chữ nhật. Do $\Pi_t$ là tổ hợp lồi theo từng hàng,

$
\begin{aligned}
f-\Pi_t\Pi_s f&=(f-\Pi_t f)+\Pi_t(f-\Pi_s f),\\
\|f-\Pi_t\Pi_s f\|_\infty&\le\|f-\Pi_t f\|_\infty+\|\Pi_t\|\,\|f-\Pi_s f\|_\infty\\
&\le\tfrac18 h_t^2\|f_{tt}\|_\infty+\tfrac18 h_s^2\|f_{ss}\|_\infty.
\end{aligned}
$

$\square$

**Thử trên hình.** Xoay để nhìn dọc từng phương, sau đó chọn mặt sai số tuyệt đối. Với $f=\sin t\cos s$, hai chuẩn đạo hàm không vượt 1, nên nếu $h_t=h_s=1/4$ cận là $1/64$.

**Dự đoán.** Ở bốn góc, mặt nội suy và mặt thật có tách nhau khi xoay hình không?

<a id="mat-noi-suy"></a>

*Mô phỏng tương tác có trong bản Quarto.*

**Giải thích.** Thay từng cặp tọa độ góc vào bốn trọng số.

![H3.3 · Lưới song tuyến tính của sin t nhân cos s khớp tại các đỉnh và có sai số bên trong ô.](../assets/figs/ch03_fig03_bilinear.png)

<a id="buoi-3-2"></a>

## Hình thang và ô chứa điểm gấp

<a id="def-trap"></a>

**Định nghĩa 3.7 · Hình thang tổ hợp**

**Tích phân dây cung (T1).** Trên $[l,r]$ dài $h$, mỗi trọng số tuyến tính có diện tích $h/2$. Ghép các ô cho

$
T_h\varphi=h\left(\tfrac12\varphi(a)+\sum_{j=2}^{n-1}\varphi(t_j)+\tfrac12\varphi(b)\right)=\int_I\Pi_h\varphi.
$

<a id="thm-trap"></a>

**Định lý 3.2 · Sai số hình thang (T1)**

Với $\varphi\in C^2([a,b])$ và lưới đều,

$
\left|T_h\varphi-\int_a^b\varphi(s)\,\mathrm ds\right|\le
\frac{b-a}{12}h^2\|\varphi''\|_\infty .
$

Nếu $\varphi''\ge0$ thì hình thang cho cận trên của tích phân.

**Chứng minh.**

Trên ô $[l,r]$ đặt $p(s)=(s-l)(r-s)$. Khi đó $p(l)=p(r)=0$, $p'(l)=h$, $p'(r)=-h$, $p''=-2$. Tích phân từng phần hai lần cho

$
\begin{aligned}
\int_l^r p\varphi''&=[p\varphi']_l^r-\int_l^r p'\varphi'\\
&=-[p'\varphi]_l^r+\int_l^r p''\varphi\\
&=h(\varphi(r)+\varphi(l))-2\int_l^r\varphi.
\end{aligned}
$

Vậy sai số có dấu $E_i=T_{[l,r]}\varphi-\int_l^r\varphi=\tfrac12\int_l^r p\varphi''$ không âm nếu $\varphi''\ge0$. Mặt khác

$
\begin{aligned}
|E_i|&\le\frac{\|\varphi''\|_\infty}{2}\int_0^h (hx-x^2)\,\mathrm dx\\
&=\frac{\|\varphi''\|_\infty}{2}\left(\frac{h^3}2-\frac{h^3}3\right)=\frac{h^3}{12}\|\varphi''\|_\infty,\\
\left|\sum_{i=1}^{n-1}E_i\right|&\le (n-1)\frac{h^3}{12}\|\varphi''\|_\infty\\
=\frac{(b-a)h^2}{12}\|\varphi''\|_\infty .
\end{aligned}
$

Dấu bằng xảy ra với $\varphi(t)=t^2$.

$\square$

**Thử trên hình.** Chọn $t^2$ rồi so với $|t-c|$. Kéo điểm gấp tới đúng một nút. Với hàm có điểm gấp, sai số diện tích đến từ mấy ô?

**Dự đoán.** Với hàm trị tuyệt đối, dịch điểm gấp đến một nút có triệt tiêu sai số không?

*Mô phỏng tương tác có trong bản Quarto.*

**Giải thích.** Tách tích phân tại điểm gấp và so diện tích hai tam giác.

<a id="prp-kink"></a>

**Mệnh đề 3.8 · Điểm gấp cố định (T2)**

Cho $\varphi$ liên tục, Lipschitz hằng $L$, trơn $C^2$ trên từng mảnh đóng với đạo hàm một phía. Giả sử có $m$ điểm gấp và chặn chung $M_2$ cho đạo hàm cấp hai bên trong các mảnh. Sai số hình thang không vượt $h^2((b-a)M_2/12+mL)$.

**Chứng minh.**

Gọi $B$ là tập các ô có điểm gấp trong nội bộ. Khi đó $|B|\le m$. Với $[l,r]\in B$, đặt $x=l+\theta h$. Từ điều kiện Lipschitz,

$
\begin{aligned}
|\varphi(x)-\Pi_h\varphi(x)|&\le(1-\theta)L(x-l)+\theta L(r-x)\\
&=2Lh\theta(1-\theta), \\
|E_i|&\le 2Lh^2\int_0^1\theta(1-\theta)\,\mathrm d\theta=Lh^2/3.
\end{aligned}
$

Trên các ô còn lại, kể cả khi điểm gấp là đầu mút, áp dụng [Định lý 3.2](#thm-trap) với đạo hàm một phía. Do đó

$
\left|\sum_i E_i\right|\le(n-1)M_2h^3/12+mLh^2/3\le h^2((b-a)M_2/12+mL).
$

$\square$

<a id="exm-kink"></a>

**Ví dụ 3.4 · Một nếp gấp tính được chính xác**

Trên $[l,r]$ với $r-l=h$ và $c=l+d$, $0<d<h$, hình thang cho $|t-c|$ có diện tích $h^2/2$. Diện tích thật là $(d^2+(h-d)^2)/2$. Sai số là $d(h-d)\le h^2/4$. Sai số độ cao tại điểm gấp bằng $2d(h-d)/h$, có thể tới $h/2$. Hai bậc khác nhau do tích phân có thêm chiều rộng ô.

![H3.4 · Với điểm gấp 0,37 nằm ở giữa một ô, sai số chiều cao giảm bậc một và sai số diện tích giảm bậc hai.](../assets/figs/ch03_fig04_trapezoid.svg)

## Gauss–Legendre và phép chia tại điểm gãy (T6)

<a id="def-quadrature"></a>

**Định nghĩa 3.8 · Quy tắc cầu phương và bậc chính xác**

Cầu phương số (*quadrature*) thay $\int_l^r v$ bằng $\sum_{\nu=1}^q w_\nu v(x_\nu)$. Các $x_\nu$ là nút cầu phương, $w_\nu$ là trọng số. Bậc chính xác đại số là số nguyên lớn nhất $d$ sao cho quy tắc đúng cho mọi đa thức bậc không quá $d$. Sai số cầu phương đo chênh lệch với tích phân đúng trong số học chính xác. Sai số làm tròn phát sinh thêm vì máy chỉ lưu hữu hạn chữ số.

Đặt $H=r-l$, $m=(l+r)/2$.

* **Hình thang** $T=H[v(l)+v(r)]/2$ tích phân dây cung nên đúng đến bậc 1. Từ phần dư nội suy, với $v\in C^2$, sai số không quá $\|v''\|_\infty\int_l^r(x-l)(r-x)\,\mathrm d x/2=H^3\|v''\|_\infty/12$.
* **Simpson** $S=H[v(l)+4v(m)+v(r)]/6$. Đối xứng cho đúng các lũy thừa lẻ của $x-m$. Với hằng và bình phương, hai vế cho $H,H^3/12$. Lũy thừa bốn cho $H^5/48$ thay vì $H^5/80$. Với $v\in C^4$, trừ Taylor bậc ba tại $m$. Tích phân và tổng đều có trọng số không âm, nên sai số không quá $(1/48+1/80)H^5\|v^{(4)}\|_\infty/24=H^5\|v^{(4)}\|_\infty/720$. Đây là một chặn đủ dùng.
* **Gauss–Legendre hai điểm** dùng $m\pm H/(2\sqrt3)$ với trọng số $H/2$. Đối xứng và mômen bậc hai cũng cho bậc 3. Với $v(x)=x^3$ trên $[0,1]$, trung bình hai lập phương bằng $1/8+3(1/2)/12=1/4$.

<a id="thm-gauss"></a>

**Định lý 3.3 · Gauss–Legendre**

Đặt $H=r-l>0$. Với số nguyên $q\ge1$, có quy tắc $q$ nút trong $(l,r)$, trọng số dương và bậc chính xác đúng bằng $2q-1$. Với $v\in C^{2q}$, sai số tuyệt đối không vượt $2H(H/2)^{2q}\|v^{(2q)}\|_\infty/(2q)!$.

**Chứng minh.**

**Xây dựng nút.** Ký hiệu $\mathcal P_d$ là không gian đa thức bậc không quá $d$. Tìm $P(x)=x^q+\sum_{k=0}^{q-1}c_kx^k$ thỏa $\int_l^r x^jP(x)\,\mathrm dx=0$ với $0\le j<q$. Hệ phương trình là

$
\begin{aligned}
\sum_{k=0}^{q-1}G_{jk}c_k&=-\int_l^r x^{q+j}\,\mathrm dx,\qquad G_{jk}=\int_l^r x^{j+k}\,\mathrm dx,\\
z^\top Gz&=\int_l^r\left(\sum_{k=0}^{q-1}z_kx^k\right)^2\mathrm dx>0\quad(z\ne0).
\end{aligned}
$

Suy ra $G$ khả nghịch. Gọi $x_1,\ldots,x_m$ là các nghiệm đổi dấu của $P$ trong $(l,r)$ và $S(x)=\prod_{i=1}^m(x-x_i)$ (tích rỗng bằng 1). Tích $PS$ giữ dấu và không đồng nhất bằng 0. Nếu $m<q$ thì

$
0=\left|\int_l^r PS\right|=\int_l^r |PS|>0,
$

mâu thuẫn. Vậy $m=q$ và tất cả các nghiệm đều đơn.

**Trọng số và bậc chính xác.** Đặt

$
L_i(x)=\prod_{j\ne i}\frac{x-x_j}{x_i-x_j},\qquad
w_i=\int_l^r L_i,\qquad Qv=\sum_{i=1}^q w_i v(x_i).
$

Với $p\in\mathcal P_{2q-1}$, chia $p=Pu+v$, $u,v\in\mathcal P_{q-1}$. Vì $v=\sum_i v(x_i)L_i$, ta được

$
\begin{aligned}
\int_l^r p&=\int_l^r Pu+\int_l^r v=\sum_i w_i v(x_i)=Qp,\\
\int_l^r L_i^2&=Q(L_i^2)=\sum_j w_j\delta_{ij}^2=w_i>0,\\
Q(P^2)&=0<\int_l^r P^2 .
\end{aligned}
$

Dòng thứ hai dùng $2q-2\le2q-1$, dòng cuối cho phản ví dụ bậc $2q$.

**Sai số.** Gọi $T$ là đa thức Taylor bậc $2q-1$ của $v$ tại trung điểm. Theo công thức phần dư Lagrange và $\sum_i w_i=Q1=H$,

$
\begin{aligned}
\|v-T\|_\infty&\le (H/2)^{2q}\|v^{(2q)}\|_\infty/(2q)!,\\
\left|\int_l^r v-Qv\right|&=\left|\int_l^r(v-T)-Q(v-T)\right|\\
&\le (H+\sum_i w_i)\|v-T\|_\infty\\
&\le 2H(H/2)^{2q}\|v^{(2q)}\|_\infty/(2q)! .
\end{aligned}
$

$\square$

Để chuyển nút $z$ từ $[-1,1]$ tới $[l,r]$, dùng $x=l+H(1+z)/2$, nhân trọng số với $H/2$. Với $q$ nút ở mỗi ô, cộng cận Taylor vừa chứng minh cho sai số tối đa $2(b-a)(h/2)^{2q}\|v^{(2q)}\|_\infty/(2q)!$. Nếu chỉ biết $C^2$, trừ tiếp tuyến ở tâm. Phần dư không vượt $h^2\|v''\|_\infty/8$. Mọi quy tắc dương đúng trên affine và tích phân thật đều có khối lượng $h$ trên ô, nên tổng hai cận là $(b-a)h^2\|v''\|_\infty/4$ (T6). Khi hàm có góc ở đỉnh nón, phải chia trước để dùng đạo hàm từng sườn.
**Thử trên hình.** Cố định $q=3$ và thử lần lượt $r=4,5,6$. Bậc nào làm sai số vượt mức làm tròn?

**Dự đoán.** Hai điểm Gauss có tích phân đúng cả $t^3$ và $t^4$ không?

*Mô phỏng tương tác có trong bản Quarto.*

**Giải thích.** So bậc với $2q-1$ và đối chiếu $1/(r+1)$.

![H3.5 · Vùng sai số gần 0 kết thúc ở bậc 2m−1. Chia nón thành hai sườn cải thiện rõ kết quả tích phân.](../assets/figs/ch03_fig05_gauss_exactness.png)

## Thác triển trơn tại đầu mút

<a id="prp-extension"></a>

**Mệnh đề 3.9 · Thác triển ba điểm (T3)**

Nếu cần dữ liệu tới $a-x_0$, $3x_0\le b-a$, đặt

$
\tilde f(a-x)=6f(a+x)-8f(a+2x)+3f(a+3x),\quad 0\le x\le x_0.
$

Nếu $f\in C^2(I)$, dùng công thức đối xứng ở đầu phải và giữ $f$ trong đoạn sẽ cho thác triển lớp $C^2$.

**Chứng minh.**

Đặt $\tilde f(a-x)=\sum_{k=1}^3 c_k f(a+kx)$. Đạo hàm theo $t=a-x$ là $-\mathrm d/\mathrm dx$. Muốn ghép liên tục tới cấp hai cho mọi $f$, cần và đủ

$
\tilde f^{(j)}(a^-)=\sum_{k=1}^3c_k(-k)^j f^{(j)}(a^+)=f^{(j)}(a^+),\qquad j=0,1,2.
$

Hệ số phải thỏa

$
\begin{aligned}
c_1+c_2+c_3&=1,\\
c_1+2c_2+3c_3&=-1,\\
c_1+4c_2+9c_3&=1.
\end{aligned}
$

Trừ dòng đầu khỏi từng dòng sau cho $c_2+2c_3=-2$, $3c_2+8c_3=0$. Suy ra $2c_3=6$, $c_2=-8$, $c_1=6$. Ở đầu phải đặt $\tilde f(b+x)=\sum_k c_k f(b-kx)$, khi đó $\tilde f^{(j)}(b^+)=\sum_k c_k(-k)^j f^{(j)}(b^-)=f^{(j)}(b^-)$. Điều kiện $3x_0\le b-a$ bảo đảm mọi đối số đều thuộc $I$.

$\square$

![H3.6 · Với cos tại 0, thác triển hằng trùng tiếp tuyến nhưng sai đạo hàm hai. Công thức ba điểm khớp cả ba cấp.](../assets/figs/ch03_fig06_extension.svg)

### Chọn công cụ khi có điểm gãy

Trên $[l,r]$ dài $h$, gọi $L$ là dây cung của $f$ và $M=\max|f''|$ nếu $f\in C^2[l,r]$. Cùng xuất phát từ $|f(x)-L(x)|\le M(x-l)(r-x)/2$, hai phép đo cho hai kết quả khác nhau.

| Đích cần xấp xỉ | Phép tính | Cận |
|---|---|---|
| Giá trị hàm tại mọi $x$ | Lấy cực đại tại trung điểm của **cận** | $Mh^2/8$ |
| Tích phân trên một đoạn | $\frac M2\int_0^h y(h-y)\,\mathrm dy$ | $Mh^3/12$ |
| Tích phân trên $[a,b]$ chia đều | Cộng $(b-a)/h$ cận với $M$ chung | $(b-a)Mh^2/12$ |

**Bài chọn phương pháp.** Cần tính $\int_0^1 |x-0{,}37|\,\mathrm dx$. Bạn sẽ tăng bậc Gauss trên cả đoạn hay thêm một nút? Hãy dự đoán sai số hình thang với mười đoạn đều rồi tìm quy tắc chính xác chỉ dùng ba giá trị hàm.

<details>
<summary>Tách theo miền trơn</summary>

Gọi $c=0{,}37$. Mọi đoạn không chứa $c$ ở bên trong đều cho kết quả đúng vì hàm affine trên đoạn đó. Tại $l=0{,}3$, $r=0{,}4$, đặt $d=c-l$, $p=r-c$. Diện tích hình thang trừ diện tích hai tam giác bằng

$
\frac{(d+p)^2}{2}-\frac{d^2+p^2}{2}=dp=0{,}0021.
$

Không được lấy $M=0$ trên cả đoạn chứa $c$. Dùng hình thang trên $[0,c]$ và $[c,1]$ cho đúng $(c^2+(1-c)^2)/2=0{,}2669$. Với nguồn $g(t)=t$ của P4, mọi dây cung đã trùng với $g$. Hãy kiểm tra điều gì thay đổi khi dùng giá trị trung bình ở Chương 4.

</details>

## Bài tập cuối chương

### Củng cố và đọc bài báo

1. Lập bảng sai số tại nút và giữa ô cho $1,t,t^2$ khi $n=3,5$. Đối chiếu tỉ số với H3.2.
2. Cho hàm song tuyến tính có giá trị bốn góc lần lượt $1,-2,3,0$. Tính giá trị giữa ô, chuẩn cực đại, chứng minh tính duy nhất.

3. Xem (7)–(8), (13)–(15) trong Lemma 1–2 của [[perfilieva2024volterra](../references.md#ref-perfilieva2024volterra)]. Khi thay dữ liệu nút bằng các số $c_i$, cần chặn thêm đại lượng nào? Có thể áp dụng quy tắc cực đại ở đỉnh trực tiếp cho sai số của một hàm trơn bất kỳ không?
4. Tìm hai trọng số giữa ô tại $x=l+h/4$.

5. Tính tích phân nội suy của $x^2$ trên đoạn đơn vị với hai ô.
6. Tính chuẩn toán tử nội suy tuyến tính trên $C(I)$.

7. Hàm $ts$ có được tái tạo chính xác bởi nội suy song tuyến tính không?
8. **Tự dẫn xuất.** Tìm hệ số $1/12$ của hình thang từ nhân Peano trên một ô.

9. Tính sai số hình thang của $|x-c|$ trên $[0,h]$ với $0<c<h$.
10. Nếu $c$ là nút lưới, câu trên thay đổi thế nào?

11. Tự tìm hai nút Gauss đối xứng trên $[-1,1]$.
12. Thử hai nút ấy với $x^4$.

13. Dùng Gauss hai điểm trên cả $[-h,h]$ cho nón tâm 0. Tìm sai số tương đối diện tích.
14. Vì sao trọng số Gauss $w_j$ dương?

15. Tìm $a_1,a_2,a_3$ để $\sum_{j=1}^3a_jf(jx)$ ghép trơn cấp hai với $f$ tại đối số $-x$.
16. Cho thác triển trên, chặn chuẩn và nêu điều kiện độ dài.

[Đối chiếu bài 1–16](../appendices/solutions.md#noi-suy)

<a id="luyen-03"></a>

### Thiết kế lưới và cận sai số

17. **Nội suy từ hai số.** Với $f(t)=t^3$ trên $[1,2]$, tính nội suy tại $5/4$, sai số có dấu $f-\Pi f$ và tìm $\xi$ trong công thức phần dư.
18. **Thiết kế lưới có nhiễu.** Nội suy $\sin(\pi t)$ trên đoạn đơn vị từ mẫu sai tối đa $0{,}0002$. Cần bao nhiêu ô đều để bảo đảm sai số dưới $0{,}001$?
19. **Độ cao và diện tích.** Trên lưới $h=0{,}2$ của $[0,1]$, tính sai số lớn nhất của nội suy và sai số tích phân hình thang với $|t-0{,}37|$, rồi làm lại với $h=0{,}1$.
20. **Lưới không đều.** Cho các độ dài $h_i$ có tổng $\ell$, $H=\max h_i$. Chứng minh cận hình thang vẫn có hệ số $1/12$ khi dùng $H$.
21. **Chọn hai bước.** Với $f=t^2+9s^2$ trên hình vuông đơn vị, so sánh lưới $6\times6$ ô với $3\times12$ ô về chuẩn sai số nội suy song tuyến tính.
22. **Phép chia không đều.** Với $f(x)=x^2$ trên $[0,3]$, nội suy tại $0,1,3$. Tính sai số đều chính xác và mọi điểm đạt nó.
23. **Đa thức Bernstein.** Với $f(x)=x^2$ trên $[0,1]$, tính $B_nf-f$ và tìm $n$ nhỏ nhất để sai số đều không vượt $10^{-3}$.
24. **Xấp xỉ đều tốt nhất.** Tìm hàm affine gần $x^2$ nhất theo chuẩn đều trên $[0,1]$. Gợi ý xét $e(0)-2e(1/2)+e(1)$.

[Đối chiếu bài 17–24](../appendices/solutions.md#loi-03)
