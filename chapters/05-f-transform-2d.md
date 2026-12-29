# Chương 5 · Phép biến đổi F hai biến

[Mục lục](../README.md) · [Văn bản Raw](https://raw.githubusercontent.com/stoanhoc-07/fuzzy-transform-volterra/main/chapters/05-f-transform-2d.md) · [Nguồn](../references.md)

| Buổi | Câu hỏi chính | Tự dựng lại | Vận dụng |
|---|---|---|---|
| [1](#ft-hinh-chu-nhat) | Khi nào tính được hai trung bình riêng? | Phân tích tích phân của $v(t)w(s)$. | Tính thành phần giữa của $ts^2$ trên ba nút mỗi trục. |
| [2](#buoi-5-2) | Phần ngoài tam giác ảnh hưởng thế nào? | Chia đôi tích phân trên đường chéo bằng đối xứng. | Thay nhân hằng 1 bằng hằng 3, so hai cách mở rộng. |

<a id="ft-hinh-chu-nhat"></a>

## Phân hoạch trên hình chữ nhật

<a id="def-product"></a>

**Định nghĩa 5.1 · Tập nền tích và họ hàm cơ sở tích**

Cho $a<b$, $c<d$, $I=[a,b]$, $J=[c,d]$. Tập nền bây giờ là tích Descartes $U=[a,b]\times[c,d]$. Cho $\mathcal A=(A_1,\ldots,A_n)$ và $\mathcal B=(B_1,\ldots,B_m)$ là hai phân hoạch mờ theo [Định nghĩa 4.5](04-f-transform-1d.md#def-partition), ứng với $a=t_1<\cdots<t_n=b$ và $c=s_1<\cdots<s_m=d$. Đặt

$
C_{ij}(t,s)=A_i(t)B_j(s),\qquad
m_i=\int_a^b A_i(t)\,\mathrm dt,\quad \nu_j=\int_c^d B_j(s)\,\mathrm ds.
$

Ở đây $C_{ij}$ dùng tích số thực. Chỉ số $i$ theo biến thứ nhất, $j$ theo biến thứ hai. Hai họ có thể khác nhau về số điểm, khoảng cách và hình dạng.

Tại mỗi $(t,s)\in U$ có nhiều nhất bốn $C_{ij}$ khác 0 do [Mệnh đề 4.2](04-f-transform-1d.md#prp-local-partition). Ta có

$
\sum_{i,j}C_{ij}(t,s)=\left(\sum_i A_i(t)\right)\left(\sum_j B_j(s)\right)=1,
\quad \int_a^b\int_c^d C_{ij}(t,s)\,\mathrm ds\,\mathrm dt=m_i\nu_j.
$

## Đọc một bảng trung bình như một ảnh

Hạt nhân $k(t,s)=t-s$ bằng 0 trên đường chéo. Nếu lấy trung bình hai biến, đường chéo ma trận có còn bằng 0? Ta cần phân biệt hai trục ngay từ cách đặt chỉ số.

Với $k=e^{ts}$, mỗi cặp tọa độ đưa đến một giá trị. Mỗi phần tử của $K$ tóm tắt một vùng xung quanh cặp đó. Trước khi tính, hãy dự đoán vùng nào bị cắt cụt ở cạnh hình vuông.

<a id="exm-pixel"></a>

**Ví dụ 5.1 · Trung bình một ô và một thành phần F**

Với $k(t,s)=ts$ trên $[0,1]^2$, trung bình đều toàn ô bằng $1/4$. Nếu đặt nón góc $(1-t)(1-s)$, khối lượng là $1/4$ và tử số là $(1/2-1/3)^2=1/36$. Thành phần chuẩn hóa bằng $1/9$. Thay trọng số đã thay vị trí đại diện theo cả hai trục.

<a id="prp-product-mass"></a>

**Mệnh đề 5.1 · Khối lượng và bốn trọng số trong ô**

Riêng với hai phân hoạch tam giác đều, ký hiệu $h_t=(b-a)/(n-1)$ và $h_s=(d-c)/(m-1)$. Khối lượng nón tích là $m_i\nu_j$. Tại $(t_i+\theta h_t,s_j+\eta h_s)$, các trọng số ở bốn đỉnh theo thứ tự $(i,j),(i+1,j),(i,j+1),(i+1,j+1)$ là

$
(1-\theta)(1-\eta),\quad\theta(1-\eta),\quad(1-\theta)\eta,\quad\theta\eta .
$

**Chứng minh.**

Theo công thức tích phân lặp và định nghĩa khối lượng,

$
\begin{aligned}
\int_I\int_J A_i(t)B_j(s)\,\mathrm ds\,\mathrm dt\\
&=\int_I A_i(t)\left(\int_J B_j(s)\,\mathrm ds\right)\mathrm dt=m_i\nu_j,\\
\sum_{i,j}A_i(t)B_j(s)&=\left(\sum_i A_i(t)\right)\left(\sum_j B_j(s)\right)=1.
\end{aligned}
$

Trên ô đang xét, ma trận các trọng số khác 0 có thể có là

$
\begin{pmatrix}1-\theta\\\theta\end{pmatrix}
\begin{pmatrix}1-\eta&\eta\end{pmatrix}
=\begin{pmatrix}(1-\theta)(1-\eta)&(1-\theta)\eta\\
\theta(1-\eta)&\theta\eta\end{pmatrix}.
$

$\square$

**Thử trên hình.** So sánh nón $(3,3)$, nón $(1,3)$ và nón $(1,1)$. Sau đó chuyển sang bốn nón cùng ô và xem mặt tổng. Các chỉ số $i,j$ lúc này chỉ góc dưới bên trái của ô.

**Dự đoán.** Khi nhìn từ trên xuống, giá đỡ của tích hai nón có hình gì?

<a id="mat-non"></a>

*Mô phỏng tương tác có trong bản Quarto.*

**Giải thích.** Xác định hai khoảng trên đó từng thừa số dương.

![H5.1 · Ba nón tích tại miền trong, cạnh và góc có hình dạng khác nhau. Trong một ô có tối đa bốn nón tham gia.](../assets/figs/ch05_fig01_product_basis.png)

## Lấy trung bình theo hai trục

<a id="def-fttwo"></a>

**Định nghĩa 5.2 · Phép biến đổi F hai biến và tái tạo**

Trở lại hai phân hoạch bất kỳ. Với $f\in C([a,b]\times[c,d])$, đặt $K_{\mathcal A,\mathcal B}f=(F_{ij}[f])\in\mathbb R^{n\times m}$ (viết $K_h f$ khi đã cố định họ đều) và $\mathcal R_h K=\mathbf A^TK\mathbf B$. Ta có

$
\begin{aligned}
F_{ij}[f]&=\frac1{m_i\nu_j}\int_I\int_J
       f(t,s)A_i(t)B_j(s)\,\mathrm d s\,\mathrm d t,\\
Q^{(2)} f(t,s)&=\sum_{i,j}F_{ij}[f]A_i(t)B_j(s)
=\mathbf A(t)^T K\mathbf B(s),\qquad K_{ij}=F_{ij}[f].
\end{aligned}
$

Ở đây $\mathbf A,\mathbf B$ là hai vectơ cột các hàm cơ sở. Hàng ứng với $t$, cột ứng với $s$. Xem Definition 11 và 13, (49), (51) [[perfilieva2006](../references.md#ref-perfilieva2006), pp. 1019-1020]. Tính tuyến tính, dương, giữ hằng và chuẩn bằng 1 theo chuẩn max từng phần tử đều do chuẩn hóa trọng số và tổ hợp lồi.

<a id="def-product-discrete"></a>

**Định nghĩa 5.3 · Dữ liệu rời rạc trên tích hai tập mẫu**

Cho $P=\{p_1,\ldots,p_N\}\subseteq[a,b]$ và $Q=\{q_1,\ldots,q_M\}\subseteq[c,d]$. Giả sử các giá trị $Y_{rs}=f(p_r,q_s)$ đều đã biết và mỗi tập mẫu đủ dày đối với họ tương ứng. Theo Definition 12, (50) [[perfilieva2006](../references.md#ref-perfilieva2006), p. 1019],

$
F_{ij}^{P,Q}
=\frac{\sum_{r=1}^N\sum_{\ell=1}^M Y_{r\ell}A_i(p_r)B_j(q_\ell)}
{\bigl(\sum_{r=1}^N A_i(p_r)\bigr)\bigl(\sum_{\ell=1}^M B_j(q_\ell)\bigr)} .
$

Viết $W_{ir}=A_i(p_r)$, $Z_{j\ell}=B_j(q_\ell)$, $D_W,D_Z$ là các ma trận đường chéo chứa tổng từng hàng tương ứng. Nhân ma trận theo chỉ số cho

$
K^{P,Q}=D_W^{-1}WYZ^\top D_Z^{-1},\qquad
\widehat Y=W^\top K^{P,Q}Z .
$

Nếu chỉ có một tập cặp quan sát rời rạc thiếu một số tổ hợp thì mẫu số phải cộng trên đúng các cặp có mặt. Phép tách thành hai tổng trên cần cấu trúc tích.

<a id="prp-rect-general"></a>

**Mệnh đề 5.2 · Sai số đều trên hình chữ nhật bất kỳ**

Ký hiệu $H_t=\max_i(t_{i+1}-t_i)$, $H_s=\max_j(s_{j+1}-s_j)$. Với $f\in C(U)$, đặt

$
\omega_f(\delta,\eta)=
\sup_{\substack{(t,s),(\xi,\zeta)\in U\\|t-\xi|\le\delta,\ |s-\zeta|\le\eta}}
|f(t,s)-f(\xi,\zeta)|.
$

Khi đó $\|Q^{(2)} f-f\|_\infty\le\omega_f(2H_t,2H_s)$. Vì vậy mọi dãy có $H_t,H_s\to0$ cho hội tụ đều, suy ra kết luận tồn tại trong Theorem 14 [[perfilieva2006](../references.md#ref-perfilieva2006), p. 1020].

**Chứng minh.**

Cố định $(t,s)$. Nếu $C_{ij}(t,s)C_{ij}(\xi,\zeta)>0$ thì $|t-\xi|\le|t-t_i|+|\xi-t_i|\le2H_t$ và $|s-\zeta|\le2H_s$. Do đó với từng cặp đang có trọng số dương tại $(t,s)$,

$
\begin{aligned}
|F_{ij}[f]-f(t,s)|
&\le\frac{\int_U|f(\xi,\zeta)-f(t,s)|C_{ij}(\xi,\zeta)\,\mathrm d\xi\,\mathrm d\zeta}{m_i\nu_j}\\
&\le\omega_f(2H_t,2H_s),\\
|Q^{(2)} f(t,s)-f(t,s)|&\le\sum_{i,j}C_{ij}(t,s)|F_{ij}[f]-f(t,s)|\le\omega_f(2H_t,2H_s).
\end{aligned}
$

Lấy supremum rồi dùng tính liên tục đều trên hình chữ nhật compact.

$\square$

<a id="prp-separable"></a>

**Mệnh đề 5.3 · Tách theo trục**

Với $f$ liên tục trên hình chữ nhật, $F_{ij}=F_i^tF_j^s=F_j^sF_i^t$ và $Q^{(2)}=Q_tQ_s=Q_sQ_t$.

**Chứng minh.**

Đặt $p_i=A_i/m_i$, $q_j=B_j/\nu_j$. Tích dưới dấu tích phân liên tục trên hình chữ nhật compact nên được đổi thứ tự tích phân theo định lý Fubini,

$
\begin{aligned}
F_i^t(F_j^s f)&=\int_I p_i(t)\left[\int_J f(t,s)q_j(s)\,\mathrm ds\right]\mathrm dt\\
&=F_{ij}[f]=\int_J q_j(s)\left[\int_I f(t,s)p_i(t)\,\mathrm dt\right]\mathrm ds\\
&=F_j^s(F_i^t f).
\end{aligned}
$

Do $B_j$ độc lập với $t$ và $A_i$ độc lập với $s$,

$
\begin{aligned}
Q_t(Q_s f)&=\sum_i A_i F_i^t\left[\sum_j B_j F_j^s f\right]\\
&=\sum_{i,j}A_iB_j F_{ij}[f]=Q^{(2)}f\\
&=\sum_j B_j F_j^s\left[\sum_i A_i F_i^t f\right]=Q_s(Q_t f).
\end{aligned}
$

$\square$

<a id="cor-separable"></a>

**Hệ quả 5.1 · Hạt nhân hạng một**

Nếu $f(t,s)=v(t)w(s)$ thì $K=xy^T$ với $x_i=F_i^t[v]$, $y_j=F_j^s[w]$. Hạng ma trận bằng 1 khi cả hai vectơ khác 0, bằng 0 trong trường hợp còn lại. Công thức này cũng áp dụng cho tích các lũy thừa dịch tâm.

**Chứng minh.**

Theo [Mệnh đề 5.3](#prp-separable),

$
K_{ij}=F_i^t[v(t)F_j^s[w]]=F_i^t[v]F_j^s[w]=x_i y_j.
$

Cột thứ $j$ bằng $y_j x$. Nếu $y\ne0$ thì $\operatorname{Im}K=\operatorname{span}\{x\}$. Nếu $y=0$ thì $K=0$. Lấy $v(t)=(t-t_i)^p$, $w(s)=(s-s_j)^q$ với tâm cố định cho công thức mômen tích.

$\square$

Từ mục kế tiếp, ta chuyên biệt hóa cho hai phân hoạch **tam giác đều** của P24, với độ dài đoạn con tương ứng là $h_t,h_s$.

## Mômen và tính độc lập

<a id="prp-mixed"></a>

**Mệnh đề 5.4 · Mômen hỗn hợp**

Mật độ tích là tích hai mật độ đã chuẩn hóa. Viết $X=\xi-t_i$, $Y=\eta-s_j$. Ký hiệu $E$ là tích phân theo mật độ này. Tính chất tách cho $E(|X||Y|)=E|X|E|Y|=h_t h_s/9$ và $E(XY)=\theta_i\theta_j h_t h_s/9$. Hai mômen bậc hai vẫn là $h_t^2/6,h_s^2/6$.

Đặt $x_i=t_i+\mu^t_{i1}$, $y_j=s_j+\mu^s_{j1}$. Với các hàm $1,t,s,ts$, hệ số lần lượt là $1,x_i,y_j,x_i y_j$. Với $t^2+s^2$ hệ số là

$
t_i^2+2t_i\mu^t_{i1}+h_t^2/6+s_j^2+2s_j\mu^s_{j1}+h_s^2/6.
$

**Chứng minh.**

Theo [Hệ quả 5.1](#cor-separable), $E[u(X)v(Y)]=E[u(X)]E[v(Y)]$. Trên mỗi sườn, tích phân chuẩn hóa của khoảng cách tới nút là

$
\frac{\int_0^{h_t}x(1-x/h_t)\,\mathrm dx}{h_t/2}
=\frac{h_t^2/6}{h_t/2}=\frac{h_t}{3}.
$

Khi có hai sườn, tử và mẫu cùng nhân 2. Kết hợp với [Bổ đề 4.3](04-f-transform-1d.md#lem-moments) cho

$
\begin{aligned}
E|XY|&=(h_t/3)(h_s/3),\qquad E(XY)=(\theta_i h_t/3)(\theta_j h_s/3),\\
E[(t_i+X)(s_j+Y)]&=(t_i+EX)(s_j+EY)=x_iy_j,\\
E[(t_i+X)^2+(s_j+Y)^2]&=t_i^2+s_j^2+2t_iEX+2s_jEY+E X^2+E Y^2 .
\end{aligned}
$

Thay $EX=\mu^t_{i1}$, $EY=\mu^s_{j1}$, $EX^2=h_t^2/6$, $EY^2=h_s^2/6$ thu được các hệ số đã nêu.

$\square$

<a id="exm-skew"></a>

**Ví dụ 5.2 · Hạt nhân phản đối xứng**

Cùng ba nút trên $[0,1]$, $x=y=(1/6,1/2,5/6)^T$. Với $k=t-s$, $K_{ij}=x_i-x_j$, nên

$
K=\frac13\begin{pmatrix}0&-1&-2\\1&0&-1\\2&1&0\end{pmatrix}.
$

Đường chéo bằng 0 do hai trung bình giống nhau. Tại $(1/4,3/4)$, bốn hệ số là $-1/3,-2/3,0,-1/3$, trọng số bằng nhau. Giá trị tái tạo $-1/3$ khác giá trị đúng $-1/2$.

<a id="exm-table"></a>

**Ví dụ 5.3 · Từ ma trận số tới giá trị giữa ô**

Với $k=ts$ và ba nút đều theo mỗi trục trên đoạn đơn vị, [Hệ quả 5.1](#cor-separable) cho

$
K=\frac1{36}\begin{pmatrix}1&3&5\\3&9&15\\5&15&25\end{pmatrix}.
$

Ở $(1/4,3/4)$ ta ở tâm ô có các đỉnh mang tử số $3,5,9,15$. Giá trị tái tạo là $32/144=2/9$. Hàm thật bằng $3/16$, nên sai số tuyệt đối là $5/144$. Nếu nội suy bốn **mẫu thật**, ta được chính xác $3/16$ vì $ts$ song tuyến tính.

**Thử trên hình.** Chọn $ts$, ba nút mỗi phương và ô $(1,2)$. Sau khi kiểm tra $5/144$, chỉ đổi số nút trục $s$ và xác định bốn hệ số mới.

**Dự đoán.** Với $t-s$ và hai phân hoạch giống nhau, sai số trên đường chéo có bằng 0 không?

*Mô phỏng tương tác có trong bản Quarto.*

**Giải thích.** Đổi vai hai biến rồi dùng tính đối xứng của phép lấy trung bình.

## Sai lệch từng thành phần

<a id="prp-component-2d"></a>

**Mệnh đề 5.5 · Phần bậc một ở cạnh và góc**

Cho $k\in C^2(I^2)$, bước chung $h$ và $M_{uv}=\|\partial_u\partial_v k\|_\infty$ với $u,v\in\{t,s\}$. Các đạo hàm trong biểu thức dưới đây lấy tại $(t_i,t_j)$. Khi đó

$
\left|K_{ij}-k(t_i,t_j)-\tfrac h3(\theta_i k_t+\theta_j k_s)(t_i,t_j)\right|\le C_1h^2,
\qquad C_1=\tfrac{M_{tt}+M_{ss}}{12}+\tfrac{M_{ts}}9 .
$

**Chứng minh.**

Đặt $\phi(z)=k(t_i+zX,t_j+zY)$, $0\le z\le1$. Đoạn nối nằm trong hình vuông. Theo quy tắc dây chuyền và [Định lý 1.4](01-real-analysis.md#thm-taylor),

$
\begin{aligned}
\phi'(0)&=k_t(t_i,t_j)X+k_s(t_i,t_j)Y,\\
\phi''(z)&=k_{tt}X^2+2k_{ts}XY+k_{ss}Y^2,\\
\phi(1)-\phi(0)-\phi'(0)&=\int_0^1(1-z)\phi''(z)\,\mathrm dz=:R.
\end{aligned}
$

Các đạo hàm cấp hai lấy tại điểm chạy. Theo [Mệnh đề 5.4](#prp-mixed),

$
\begin{aligned}
K_{ij}-k(t_i,t_j)&=E\phi'(0)+ER\\
&=\tfrac h3(\theta_i k_t+\theta_j k_s)(t_i,t_j)+ER,\\
|ER|&\le E|R|\le\tfrac12(M_{tt}EX^2+2M_{ts}E|XY|+M_{ss}EY^2)\\
&=\tfrac12(M_{tt}+M_{ss})h^2/6+M_{ts}h^2/9=C_1 h^2 .
\end{aligned}
$

Phải giữ $E|XY|$ trong cận vì $k_{ts}$ phụ thuộc cả $X,Y$.

$\square$

Chỉ số trong–trong làm mất cả hai hạng bậc một. Tại góc, tổng trị tuyệt đối của chúng không vượt $(M_t+M_s)h/3$.

![H5.2 · Với nhân mũ, bản đồ sai số chia cho h² làm nổi bật hàng và cột biên.](../assets/figs/ch05_fig02_k_heatmap.png)

![H5.3 · Các hệ số ở giữa, cạnh và góc cho ba đường sai số. Độ dốc trong ngoặc lấy từ cặp lưới cuối.](../assets/figs/ch05_fig03_k_orders.svg)

<a id="buoi-5-2"></a>

## Nếu chỉ biết nửa hình vuông

Với $j\le i-2$, mọi điểm trên giá tích thỏa $s\le t_{j+1}\le t_{i-1}\le t$. Nếu $j=i-1$ hoặc $j=i$, hai giá giao nhau trên một đoạn có độ dài dương. Trong đó tồn tại cặp $s>t$ có cả hai trọng số dương. Vì vậy ngay cả một hệ tam giác dưới cũng cần dữ liệu ở phía kia đường chéo. Thác triển một chiều ở Chương 3 chỉ xử lý đầu mút, không tự động cho một thác triển trơn từ tam giác.

<a id="exm-extension"></a>

**Ví dụ 5.4 · Hai cách điền cùng một miền thiếu**

Hàm $k=t-s$ trên tam giác có hai mở rộng liên tục $k_1=t-s$ và $k_2=\max(t-s,0)$. Ở ô đơn vị với nón góc $(1-t)(1-s)$, thành phần đầu của $k_1$ bằng 0 do đổi trục. Với $k_2$,

$
4\int_0^1(1-t)\int_0^t(t-s)(1-s)\,\mathrm ds\,\mathrm dt
=4\int_0^1(1-t)(t^2/2-t^3/6)\,\mathrm dt=2/15.
$

Cùng toán tử liên tục trên tam giác nhưng hai bảng hệ số khác nhau. Hãy ghi quy ước mở rộng trước khi lập bảng.

<a id="p4-nhan"></a>

### P4 và việc điền nửa trên của hình vuông

Trên $\Delta=\{(t,s):0\le s\le t\le1\}$, đặt $k(t,s)=1$. Có thể điền số 0 vào phần còn thiếu trước khi lấy trung bình không? So sánh $k_1=1$ trên toàn hình vuông và $k_0=\mathbf1_\Delta$. Hai hàm cho cùng tích phân $\int_0^t k(t,s)u(s)\,\mathrm ds$. Chỉ $k_1$ liên tục qua đường chéo. Với $k_0$, ta vẫn tính được tích phân của hàm bị chặn từng phần.

Dùng cùng một phân hoạch cho hai trục. Tích $A_i(t)A_i(s)$ bất biến khi đổi $s,t$. Hai nửa hình vuông vì thế có tích phân bằng nhau, đường chéo có diện tích 0. Do đó

$
F_{ii}[k_0]=\frac{1}{m_i^2}\int_0^1\!\int_0^t A_i(t)A_i(s)\,\mathrm ds\,\mathrm dt
=\frac{m_i^2}{2m_i^2}=\tfrac12,\qquad F_{ij}[k_1]=1.
$

Với nón tam giác đều tại $i\ge2$, $\int_0^{t_i}A_i(s)\,\mathrm ds=h/2$. Nhân với trung bình trên đường chéo cho $h/4$ hoặc $h/2$. Quyết định điền số 0 đã đổi hệ số của ẩn hiện tại. Ngay cả hai mở rộng liên tục cũng có thể khác nhau khi lấy trung bình, chẳng hạn $1$ và $1+\max(s-t,0)$ trên phần giá đỡ cắt đường chéo. Trong P4 ta giữ $k_1$.

## Sai số của mặt tái tạo

Theo [Mệnh đề 5.2](#prp-rect-general), với hai phép chia đều ta có cận $\omega_f(2h_t,2h_s)$.

<a id="thm-tensor"></a>

**Định lý 5.1 · Sai số đều trên miền trong, dải cạnh và góc**

Giả sử $f\in C^2(I\times J)$, các đạo hàm tới cấp hai mở rộng liên tục đến cạnh. Đặt $D_t=\|f_{tt}\|_\infty$, $E_t=\max_{t\in\partial I,s\in J}|f_t(t,s)|$ và định nghĩa $D_s,E_s$ theo trục kia. Gọi $\chi_t$ bằng 1 trên hai ô biên theo $t$ và 0 trên đoạn giữa các nút trong (ưu tiên 0 tại nút trong), định nghĩa $\chi_s$ cùng quy tắc. Với ít nhất ba nút mỗi chiều,

$
|f-Q^{(2)}f|\le
\frac5{24}(D_t h_t^2+D_s h_s^2)
+\frac{\chi_t h_t E_t+\chi_s h_s E_s}{3}.
$

**Chứng minh.**

Đặt $e_t=f-Q_t f$, $e_s=f-Q_s f$. Áp dụng [Định lý 4.1](04-f-transform-1d.md#thm-inner) cho từng lát cắt với các hằng chung trên hình chữ nhật,

$
\begin{aligned}
|e_t(t,s)|&\le 5D_t h_t^2/24+\chi_t(t)h_t E_t/3=:b_t(t),\\
|e_s(\xi,s)|&\le 5D_s h_s^2/24+\chi_s(s)h_s E_s/3=:b_s(s)\quad(\forall\xi\in I).
\end{aligned}
$

Cận $b_s(s)$ độc lập với $\xi$. Do tính dương và chuẩn hóa của $Q_t$,

$
\begin{aligned}
|(Q_t e_s)(t,s)|&\le \sum_i\frac{A_i(t)}{m_i}\int_I |e_s(\xi,s)|A_i(\xi)\,\mathrm d\xi\\
&\le b_s(s)\sum_i A_i(t)=b_s(s).
\end{aligned}
$

Dùng [Mệnh đề 5.3](#prp-separable) và tính tuyến tính,

$
\begin{aligned}
f-Q^{(2)}f&=f-Q_t f+Q_t(f-Q_s f)=e_t+Q_t e_s,\\
|(f-Q^{(2)}f)(t,s)|&\le b_t(t)+b_s(s).
\end{aligned}
$

Khai triển vế phải cho kết luận. Nếu đạo hàm pháp tuyến triệt tiêu trên mọi cạnh thì $E_t=E_s=0$.

$\square$

**Thử trên hình.** Chọn mặt sai số và tăng số nút. Với $f=t^2+s^2$, tại góc $(1,1)$ sai số có dấu là $-4h/3+h^2/3$. Tại tâm một ô hoàn toàn trong, nó là $5h^2/6$. Xoay để so các dải cạnh với phần giữa.

**Dự đoán.** Khi tăng số nút trên cả hai trục, góc nào của mặt $t^2+s^2$ còn sai số lớn nhất?

<a id="mat-sai-so"></a>

*Mô phỏng tương tác có trong bản Quarto.*

**Giải thích.** Tách đóng góp theo hai biến và kiểm tra một lát cắt.

Với khoảng cách max và lưới vuông, $\omega_f(2h,2h)$ đúng bằng môđun hai biến ở bán kính $2h$. Khi đối chiếu Lemma 2 và (10)–(11), hãy khoanh từng đỉnh nằm trên biên.

## Điểm gấp trên đường chéo

<a id="prp-band"></a>

**Mệnh đề 5.6 · Đếm các thành phần chịu ảnh hưởng của nếp gấp**

Với $k=|t-s|$ trên lưới vuông, nếu $i,j$ là chỉ số trong và $|i-j|\ge2$ thì $K_{ij}=k(t_i,t_j)$. Số thành phần có thể sai không vượt $7n$.

**Chứng minh.**

Với $k$ Lipschitz, theo [Mệnh đề 5.4](#prp-mixed),

$
\begin{aligned}
|K_{ij}-k(t_i,t_j)|&\le E|k(t_i+X,t_j+Y)-k(t_i,t_j)|\\
&\le L E\max(|X|,|Y|)\le L(E|X|+E|Y|)=2Lh/3.
\end{aligned}
$

Với $k(t,s)=|t-s|$, đặt $d=t_i-t_j$. Nếu $|i-j|\ge2$ thì $|X-Y|\le2h\le|d|$. Suy ra $|d+X-Y|=|d|+\operatorname{sgn}(d)(X-Y)$. Khi $i,j$ đều trong,

$
K_{ij}-|d|=\operatorname{sgn}(d)(EX-EY)=0.
$

Tập ngoại lệ nằm trong hợp của ba đường chéo $|i-j|\le1$ và bốn cạnh. Số phần tử không vượt $(3n-2)+(4n-4)\le7n$.

$\square$

<a id="cor-diagonal-count"></a>

**Hệ quả 5.2 · Từ số cột xấu đến sai số một hàng**

Với $k(t,s)=|t-s|$, đặt $d_{ij}=K_{ij}-k(t_i,t_j)$. Giả sử $|d_{ij}|\le Ch$ và $|w_j|\le h$. Với mỗi hàng trong $i$,

$
\sum_j |w_j d_{ij}|\le5Ch^2.
$

**Chứng minh.**

Theo [Mệnh đề 5.6](#prp-band), trên hàng trong chỉ các cột $B_i=\{1,n,i-1,i,i+1\}$ có thể cho sai lệch khác 0. Vậy

$
\sum_j|w_jd_{ij}|=\sum_{j\in B_i}|w_jd_{ij}|\le |B_i|h\cdot Ch\le 5Ch^2 .
$

Trên hàng biên, mômen thứ nhất theo $t$ khác 0 nên lập luận này không áp dụng.

$\square$

![H5.4 · Nhân trị tuyệt đối có sai lệch tập trung dọc đường chéo và biên. Số ô bị ảnh hưởng tăng tuyến tính.](../assets/figs/ch05_fig04_kink_diagonal.png)

## Bài tập cuối chương

### Củng cố và đọc bài báo

1. Với ba nút mỗi chiều tính $F_{12}[ts]$ và $F_{11}[t^2+s^2]$. Đổi riêng bước $s$ thành $1/4$ và tính lại.
2. Đọc Definition 4, (9)–(15) và Lemma 2 [[perfilieva2024volterra](../references.md#ref-perfilieva2024volterra), pp. 4-6]. Dùng $f=t$ tại $(h_t/2,1/2)$ trên hình vuông đơn vị để thử cận đều với hai bước bằng nhau.

3. Với nhân $t-s$, thay đổi số nút theo một trục. Giải thích khi nào tính phản đối xứng ma trận mất ý nghĩa và vì sao tích phân chỉ trên $s\le t$ sẽ làm hỏng phép tách tích.
4. Tính $F_{ij}[1]$ trên lưới chữ nhật.

5. Với $x_i=F_i[t]$, $y_j=F_j[s]$, viết $K$ cho $ts$.
6. Viết $K$ cho $t-s$ khi hai lưới trùng nhau.

7. **Tự dẫn xuất.** Tính $F_{ij}[t^2]$ với mọi $i,j$.
8. Với $k=t+s$, tính độ lệch tại góc trái dưới.

9. Tại góc trái trên của hình vuông đơn vị với bước bằng nhau, vì sao sai số của $t+s$ triệt tiêu?
10. Chứng minh chuẩn tái tạo từ bảng hệ số bằng 1.

11. Tính $E[\Delta_i\Delta_j]$ với phân phối tích của hai sườn biên trái.
12. Trên lưới $N$ ô mỗi chiều, có bao nhiêu ô bị đường $s=t$ cắt qua phần trong?

13. Chặn tổng tích phân sai số khi $N$ ô chéo có cận $Ch$ và các ô khác $Ch^2$ trên đoạn đơn vị mỗi trục.
14. Cho hai mở rộng $t-s$ và $\max(t-s,0)$ từ tam giác. So hai trung bình trên đường chéo với nón giống nhau.

[Đối chiếu bài 1–14](../appendices/solutions.md#hai-bien)

<a id="luyen-05"></a>

### Lưới hai chiều và sai số ở cạnh

15. **Tích ma trận.** Trên lưới ba nút mỗi chiều, tính bảng F của $t+2s$ trên hình vuông đơn vị và tái tạo tại tâm ô trái dưới.
16. **Lưới không vuông.** Với $h_t=1/2,h_s=1/4$ tính $F_{11}[ts]$, $F_{22}[ts]$ và $F_{35}[ts]$.
17. **Cận hỗn hợp.** Tính hằng số $C_1$ của khai triển thành phần cho $k=t^2+3ts+2s^2$ và kiểm tra độ sắc tại góc trái dưới của đoạn đơn vị.
18. **Cạnh hay góc.** Cho $k=t^2+s^2$ và $h=1/4$. Tính sai lệch thành phần tại $(1/2,1/2),(1,1/2),(1,1)$.
19. **Đối xứng.** Với $k(t,s)=-k(s,t)$ và hai phân hoạch giống nhau, chứng minh $K$ phản đối xứng rồi kiểm tra liệu $K\odot P^T$ còn như vậy không.
20. **Dữ liệu dạng bảng.** Trên $[0,1]^2$, dùng hai hàm $1-x,x$ theo mỗi trục và ba điểm quan sát $0,1/2,1$ theo mỗi trục. Với $f(t,s)=ts$, tính ma trận F rời rạc và giá trị tái tạo tại tâm. So sánh hệ số góc dưới trái với trường hợp tích phân.

[Đối chiếu bài 15–20](../appendices/solutions.md#loi-05)
